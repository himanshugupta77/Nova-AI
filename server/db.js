const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { AsyncLocalStorage } = require('node:async_hooks');
const { createClient } = require('@libsql/client');
const catalog = require('../js/data/index.js');
const gamification = require('./gamification');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = process.env.SQLITE_PATH || path.join(DATA_DIR, 'nova.db');

let db = null;
let dbReady = null;
let localDb = null;
let tursoClient = null;
const remoteTransaction = new AsyncLocalStorage();
const localTransaction = new AsyncLocalStorage();
let localTransactionTail = Promise.resolve();

function uid(prefix = 'id') {
  return `${prefix}_${crypto.randomBytes(8).toString('hex')}`;
}

function rowsFromResult(result) {
  const columns = result.columns || [];
  return (result.rows || []).map(row => {
    if (!Array.isArray(row)) return row;
    const mapped = {};
    columns.forEach((column, index) => {
      const name = typeof column === 'string' ? column : column.name;
      mapped[name] = row[name] ?? row[index];
    });
    return mapped;
  });
}

async function waitForLocalTransaction() {
  if (localTransaction.getStore()) return;
  while (true) {
    const pending = localTransactionTail;
    await pending;
    if (pending === localTransactionTail) return;
  }
}

async function executeRaw(method, sql, args) {
  if (tursoClient) {
    const tx = remoteTransaction.getStore();
    const result = await (tx || tursoClient).execute({ sql, args });
    if (method === 'run') {
      return { changes: result.rowsAffected, lastInsertRowid: result.lastInsertRowid };
    }
    const rows = rowsFromResult(result);
    return method === 'get' ? rows[0] : rows;
  }

  await waitForLocalTransaction();
  const statement = localDb.prepare(sql);
  return statement[method](...args);
}

async function execRaw(sql) {
  if (tursoClient) return tursoClient.executeMultiple(sql);
  return localDb.exec(sql);
}

async function transactionRaw(fn) {
  if (tursoClient) {
    const tx = await tursoClient.transaction('write');
    return remoteTransaction.run(tx, async () => {
      try {
        const value = await fn();
        await tx.commit();
        return value;
      } catch (error) {
        try { await tx.rollback(); } catch {}
        throw error;
      }
    });
  }

  let release;
  const pending = localTransactionTail;
  localTransactionTail = new Promise(resolve => { release = resolve; });
  await pending;
  let started = false;
  try {
    localDb.exec('BEGIN IMMEDIATE');
    started = true;
    const value = await localTransaction.run(true, fn);
    localDb.exec('COMMIT');
    started = false;
    return value;
  } catch (error) {
    if (started) {
      try { localDb.exec('ROLLBACK'); } catch {}
    }
    throw error;
  } finally {
    release();
  }
}

function makeFacade(execute, exec, transaction, batch) {
  return {
    prepare(sql) {
      return {
        get: (...args) => execute('get', sql, args),
        all: (...args) => execute('all', sql, args),
        run: (...args) => execute('run', sql, args)
      };
    },
    exec,
    transaction,
    batch
  };
}

async function batchRaw(statements) {
  if (tursoClient) return tursoClient.batch(statements, 'write');
  return transactionRaw(async () => {
    for (const statement of statements) {
      await executeRaw('run', statement.sql, statement.args || []);
    }
  });
}

function getDb() {
  if (db) return db;

  const bootDb = makeFacade(executeRaw, execRaw, transactionRaw, batchRaw);
  db = makeFacade(
    async (method, sql, args) => { await dbReady; return executeRaw(method, sql, args); },
    async sql => { await dbReady; return execRaw(sql); },
    async fn => { await dbReady; return transactionRaw(fn); },
    async statements => { await dbReady; return batchRaw(statements); }
  );

  dbReady = Promise.resolve().then(async () => {
    if (process.env.TURSO_DATABASE_URL) {
      if (!process.env.TURSO_AUTH_TOKEN) throw new Error('TURSO_AUTH_TOKEN is required when TURSO_DATABASE_URL is set.');
      tursoClient = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
    } else {
      if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
      const { DatabaseSync } = require('node:sqlite');
      localDb = new DatabaseSync(DB_PATH);
      localDb.exec('PRAGMA foreign_keys = ON;');
      localDb.exec('PRAGMA journal_mode = WAL;');
    }
    await initSchema(bootDb);
    await seedCatalog(bootDb);
    await gamification.bootstrap(bootDb);
  }).catch(error => {
    db = null;
    dbReady = null;
    throw error;
  });

  return db;
}

async function initSchema(conn) {
  await conn.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      passwordHash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'STUDENT',
      academicLevel TEXT NOT NULL DEFAULT 'Undergraduate',
      streakDays INTEGER NOT NULL DEFAULT 1,
      lastActiveDate TEXT,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS subjects (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT UNIQUE NOT NULL,
      orderIndex INTEGER NOT NULL,
      description TEXT NOT NULL,
      accentColor TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS simulation_books (
      id TEXT PRIMARY KEY,
      simId TEXT UNIQUE NOT NULL,
      subjectId TEXT NOT NULL,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      topicName TEXT NOT NULL,
      shortDescription TEXT NOT NULL,
      subjectName TEXT NOT NULL,
      academicLevel TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      durationMinutes INTEGER NOT NULL,
      simulationType TEXT NOT NULL,
      coverColor TEXT NOT NULL,
      spineColor TEXT NOT NULL,
      endpaperColor TEXT NOT NULL,
      learningLevel REAL NOT NULL,
      modulesCount INTEGER NOT NULL,
      year INTEGER NOT NULL,
      keywordsJson TEXT NOT NULL,
      eduJson TEXT NOT NULL,
      FOREIGN KEY(subjectId) REFERENCES subjects(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS quiz_questions (
      id TEXT PRIMARY KEY,
      bookId TEXT NOT NULL,
      orderIndex INTEGER NOT NULL,
      questionType TEXT NOT NULL,
      prompt TEXT NOT NULL,
      optionsJson TEXT NOT NULL,
      correctIndex INTEGER NOT NULL,
      explanation TEXT NOT NULL,
      wrongExplanationsJson TEXT NOT NULL,
      FOREIGN KEY(bookId) REFERENCES simulation_books(id) ON DELETE CASCADE,
      UNIQUE(bookId, orderIndex)
    );

    CREATE TABLE IF NOT EXISTS saved_books (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      bookId TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY(bookId) REFERENCES simulation_books(id) ON DELETE CASCADE,
      UNIQUE(userId, bookId)
    );

    CREATE TABLE IF NOT EXISTS user_progress (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      bookId TEXT NOT NULL,
      viewedIntro INTEGER NOT NULL DEFAULT 0,
      ranSimulation INTEGER NOT NULL DEFAULT 0,
      experimentSaved INTEGER NOT NULL DEFAULT 0,
      challengeCompleted INTEGER NOT NULL DEFAULT 0,
      quizPassed INTEGER NOT NULL DEFAULT 0,
      bestQuizScore INTEGER NOT NULL DEFAULT 0,
      completionPct INTEGER NOT NULL DEFAULT 0,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY(bookId) REFERENCES simulation_books(id) ON DELETE CASCADE,
      UNIQUE(userId, bookId)
    );

    CREATE TABLE IF NOT EXISTS experiment_results (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      bookId TEXT NOT NULL,
      title TEXT NOT NULL,
      subjectName TEXT NOT NULL,
      inputsJson TEXT NOT NULL,
      metricsJson TEXT NOT NULL,
      challengePassed INTEGER NOT NULL DEFAULT 0,
      timestamp TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY(bookId) REFERENCES simulation_books(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS quiz_attempts (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      bookId TEXT NOT NULL,
      title TEXT NOT NULL,
      subjectName TEXT NOT NULL,
      score INTEGER NOT NULL,
      totalQuestions INTEGER NOT NULL,
      answersJson TEXT NOT NULL,
      passed INTEGER NOT NULL DEFAULT 0,
      timestamp TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY(bookId) REFERENCES simulation_books(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS achievements (
      id TEXT PRIMARY KEY,
      code TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user_achievements (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      achievementId TEXT NOT NULL,
      unlockedAt TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY(achievementId) REFERENCES achievements(id) ON DELETE CASCADE,
      UNIQUE(userId, achievementId)
    );

    CREATE TABLE IF NOT EXISTS teacher_assignments (
      id TEXT PRIMARY KEY,
      teacherId TEXT NOT NULL,
      joinCode TEXT UNIQUE NOT NULL,
      bookId TEXT NOT NULL,
      title TEXT NOT NULL,
      instructions TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      FOREIGN KEY(teacherId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY(bookId) REFERENCES simulation_books(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS assignment_submissions (
      id TEXT PRIMARY KEY,
      assignmentId TEXT NOT NULL,
      studentId TEXT NOT NULL,
      notes TEXT,
      quizScore TEXT,
      experimentId TEXT,
      status TEXT NOT NULL DEFAULT 'JOINED',
      grade TEXT,
      teacherFeedback TEXT,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(assignmentId) REFERENCES teacher_assignments(id) ON DELETE CASCADE,
      FOREIGN KEY(studentId) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(assignmentId, studentId)
    );
  `);
}

async function seedCatalog(conn) {
  const existingBooks = (await conn.prepare('SELECT COUNT(*) AS cnt FROM simulation_books').get()).cnt;
  if (existingBooks >= catalog.ALL_BOOKS.length) return;

  const statements = [];
  const insSubj = `INSERT OR REPLACE INTO subjects (id, slug, name, orderIndex, description, accentColor)
    VALUES (?, ?, ?, ?, ?, ?)`;
  const subjIdBySlug = {};
  catalog.SUBJECTS.forEach((subject, index) => {
    const subjectId = `subj_${subject.slug}`;
    subjIdBySlug[subject.slug] = subjectId;
    statements.push({ sql: insSubj, args: [subjectId, subject.slug, subject.name, index + 1, subject.description, subject.color] });
  });

  const insBook = `INSERT OR REPLACE INTO simulation_books (
    id, simId, subjectId, code, title, topicName, shortDescription, subjectName,
    academicLevel, difficulty, durationMinutes, simulationType, coverColor, spineColor,
    endpaperColor, learningLevel, modulesCount, year, keywordsJson, eduJson
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  const insQuestion = `INSERT OR REPLACE INTO quiz_questions (
    id, bookId, orderIndex, questionType, prompt, optionsJson, correctIndex, explanation, wrongExplanationsJson
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  for (const book of catalog.ALL_BOOKS) {
    const subjectId = subjIdBySlug[book.subjectSlug] || `subj_${book.subjectSlug}`;
    statements.push({ sql: insBook, args: [
      book.id, book.simId, subjectId, book.code, book.title, book.topicName, book.shortDescription, book.subjectName,
      book.academicLevel, book.difficulty, book.durationMinutes, book.simulationType,
      book.cover, book.spine, book.endpaper, book.learningLevel, book.modulesCount, book.year || 2026,
      JSON.stringify(book.keywords || []), JSON.stringify(book.edu || {})
    ] });
    (book.quiz || []).forEach((question, index) => {
      statements.push({ sql: insQuestion, args: [
        `qq_${book.id}_${index}`, book.id, index, question.type || 'conceptual', question.prompt,
        JSON.stringify(question.options || []), question.correctIndex, question.explanation || '',
        JSON.stringify(question.wrongExplanations || [])
      ] });
    });
  }

  const insAchievement = 'INSERT OR REPLACE INTO achievements (id, code, title, description) VALUES (?, ?, ?, ?)';
  [
    ['ach_1', 'first-spark', 'First Spark', 'Inspect and explore your first simulation book'],
    ['ach_2', 'lab-explorer', 'Lab Explorer', 'Run 5 different interactive simulations'],
    ['ach_3', 'challenge-solver', 'Challenge Solver', 'Complete 3 simulation lab challenges'],
    ['ach_4', 'quiz-scholar', 'Quiz Scholar', 'Score >=80% on 3 topic quizzes'],
    ['ach_5', 'experiment-logger', 'Lab Notebook', 'Save 3 experiment snapshots'],
    ['ach_6', 'cross-subject', 'Polymath', 'Explore 4+ academic subjects']
  ].forEach(args => statements.push({ sql: insAchievement, args }));

  await conn.batch(statements);
}

module.exports = { getDb, uid };

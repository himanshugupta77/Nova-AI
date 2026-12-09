const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite');
const catalog = require('../js/data/index.js');
const gamification = require('./gamification');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = process.env.SQLITE_PATH || path.join(DATA_DIR, 'nova.db');

let db = null;

function uid(prefix = 'id') {
  return `${prefix}_${crypto.randomBytes(8).toString('hex')}`;
}

function getDb() {
  if (db) return db;
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  db = new DatabaseSync(DB_PATH);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA journal_mode = WAL;');
  initSchema(db);
  seedCatalog(db);
  gamification.bootstrap(db);
  return db;
}

function initSchema(conn) {
  conn.exec(`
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

function seedCatalog(conn) {
  const existingBooks = conn.prepare('SELECT COUNT(*) AS cnt FROM simulation_books').get().cnt;
  if (existingBooks >= catalog.ALL_BOOKS.length) return;

  conn.exec('BEGIN');
  try {
    const insSubj = conn.prepare(`
      INSERT OR REPLACE INTO subjects (id, slug, name, orderIndex, description, accentColor)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const subjIdBySlug = {};
    catalog.SUBJECTS.forEach((s, i) => {
      const sid = `subj_${s.slug}`;
      subjIdBySlug[s.slug] = sid;
      insSubj.run(sid, s.slug, s.name, i + 1, s.description, s.color);
    });

    const insBook = conn.prepare(`
      INSERT OR REPLACE INTO simulation_books (
        id, simId, subjectId, code, title, topicName, shortDescription, subjectName,
        academicLevel, difficulty, durationMinutes, simulationType, coverColor, spineColor,
        endpaperColor, learningLevel, modulesCount, year, keywordsJson, eduJson
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insQ = conn.prepare(`
      INSERT OR REPLACE INTO quiz_questions (
        id, bookId, orderIndex, questionType, prompt, optionsJson, correctIndex, explanation, wrongExplanationsJson
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const b of catalog.ALL_BOOKS) {
      const sid = subjIdBySlug[b.subjectSlug] || `subj_${b.subjectSlug}`;
      insBook.run(
        b.id, b.simId, sid, b.code, b.title, b.topicName, b.shortDescription, b.subjectName,
        b.academicLevel, b.difficulty, b.durationMinutes, b.simulationType,
        b.cover, b.spine, b.endpaper, b.learningLevel, b.modulesCount, b.year || 2026,
        JSON.stringify(b.keywords || []), JSON.stringify(b.edu || {})
      );
      (b.quiz || []).forEach((q, qi) => {
        insQ.run(
          `qq_${b.id}_${qi}`, b.id, qi, q.type || 'conceptual', q.prompt,
          JSON.stringify(q.options || []), q.correctIndex, q.explanation || '',
          JSON.stringify(q.wrongExplanations || [])
        );
      });
    }

    const insAch = conn.prepare(`
      INSERT OR REPLACE INTO achievements (id, code, title, description) VALUES (?, ?, ?, ?)
    `);
    [
      ['ach_1', 'first-spark', 'First Spark', 'Inspect and explore your first simulation book'],
      ['ach_2', 'lab-explorer', 'Lab Explorer', 'Run 5 different interactive simulations'],
      ['ach_3', 'challenge-solver', 'Challenge Solver', 'Complete 3 simulation lab challenges'],
      ['ach_4', 'quiz-scholar', 'Quiz Scholar', 'Score >=80% on 3 topic quizzes'],
      ['ach_5', 'experiment-logger', 'Lab Notebook', 'Save 3 experiment snapshots'],
      ['ach_6', 'cross-subject', 'Polymath', 'Explore 4+ academic subjects']
    ].forEach(([id, code, title, desc]) => insAch.run(id, code, title, desc));

    conn.exec('COMMIT');
  } catch (err) {
    conn.exec('ROLLBACK');
    throw err;
  }
}

module.exports = { getDb, uid };

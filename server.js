require('dotenv').config();
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const { getDb, uid } = require('./server/db');
const { askTutor } = require('./server/tutor');
const gamification = require('./server/gamification');
const catalog = require('./js/data/index.js');

const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');

function getSessionSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  const secretPath = path.join(DATA_DIR, '.session_secret');
  if (fs.existsSync(secretPath)) {
    return fs.readFileSync(secretPath, 'utf8').trim();
  }
  const generated = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(secretPath, generated, { mode: 0o600 });
  return generated;
}

const SESSION_SECRET = getSessionSecret();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const parts = String(stored || '').split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  const idx = token.indexOf('.');
  if (idx <= 0) return null;
  const data = token.slice(0, idx);
  const sig = token.slice(idx + 1);
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(data).digest('base64url');
  const b1 = Buffer.from(sig);
  const b2 = Buffer.from(expected);
  if (b1.length !== b2.length || !crypto.timingSafeEqual(b1, b2)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!parsed.sub || (parsed.exp && Date.now() > parsed.exp)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const out = {};
  const raw = req.headers.cookie || '';
  raw.split(';').forEach(part => {
    const eq = part.indexOf('=');
    if (eq > 0) {
      const k = part.slice(0, eq).trim();
      const v = part.slice(eq + 1).trim();
      out[k] = decodeURIComponent(v);
    }
  });
  return out;
}

function createApp() {
  const db = getDb();
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '512kb' }));

  // Attach authenticated user if cookie present
  app.use(async (req, _res, next) => {
    const cookies = parseCookies(req);
    const tok = verifyToken(cookies.nova_session);
    if (tok) {
      const user = (await db.prepare(`SELECT u.id,u.name,u.email,u.role,u.academicLevel,
        COALESCE(gp.currentStreak,0) AS streakDays,gp.lastActivityDate AS lastActiveDate
        FROM users u LEFT JOIN gamification_profiles gp ON gp.userId=u.id WHERE u.id=?`).get(tok.sub));
      if (user) req.user = user;
    }
    next();
  });

  function requireAuth(req, res, next) {
    if (!req.user) return res.status(401).json({ error: 'Authentication required' });
    next();
  }

  function requireTeacher(req, res, next) {
    if (!req.user) return res.status(401).json({ error: 'Authentication required' });
    if (req.user.role !== 'TEACHER') return res.status(403).json({ error: 'Teacher role required' });
    next();
  }

  function requireStudent(req, res, next) {
    if (!req.user) return res.status(401).json({ error: 'Authentication required' });
    if (req.user.role !== 'STUDENT') return res.status(403).json({ error: 'Student account required' });
    next();
  }

  function setSessionCookie(res, user) {
    const tok = signToken({ sub: user.id, role: user.role, exp: Date.now() + 7 * 86400 * 1000 });
    res.setHeader('Set-Cookie', `nova_session=${encodeURIComponent(tok)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${7 * 86400}`);
  }

  // ---- Health & Catalog APIs ----
  app.get('/api/health', async (_req, res) => {
    const booksCount = (await db.prepare('SELECT COUNT(*) AS cnt FROM simulation_books').get()).cnt;
    const subjectsCount = (await db.prepare('SELECT COUNT(*) AS cnt FROM subjects').get()).cnt;
    res.json({
      ok: true,
      db: process.env.TURSO_DATABASE_URL ? 'turso' : 'sqlite',
      booksCount,
      subjectsCount,
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim())
    });
  });

  app.get('/api/subjects', async (_req, res) => {
    const subjects = (await db.prepare('SELECT id, slug, name, orderIndex, description, accentColor FROM subjects ORDER BY orderIndex ASC').all());
    res.json({ subjects });
  });

  app.get('/api/books', async (req, res) => {
    const { subject = '', difficulty = '', level = '', q = '', page = '1', limit = '16' } = req.query;
    const clauses = [];
    const params = [];
    if (subject) { clauses.push('subjectName = ?'); params.push(String(subject)); }
    if (difficulty) { clauses.push('difficulty = ?'); params.push(String(difficulty)); }
    if (level) { clauses.push('academicLevel = ?'); params.push(String(level)); }
    if (q) {
      const like = `%${String(q).toLowerCase()}%`;
      clauses.push('(LOWER(title) LIKE ? OR LOWER(topicName) LIKE ? OR LOWER(shortDescription) LIKE ? OR LOWER(keywordsJson) LIKE ?)');
      params.push(like, like, like, like);
    }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const pg = Math.max(1, parseInt(String(page), 10) || 1);
    const lim = Math.min(128, Math.max(1, parseInt(String(limit), 10) || 16));
    const offset = (pg - 1) * lim;

    const total = (await db.prepare(`SELECT COUNT(*) AS cnt FROM simulation_books ${where}`).get(...params)).cnt;
    const rows = (await db.prepare(`
      SELECT id, simId, code, title, topicName, shortDescription, subjectName, academicLevel, difficulty,
             durationMinutes, simulationType, coverColor, spineColor, endpaperColor, learningLevel, modulesCount, year
      FROM simulation_books ${where} ORDER BY rowid ASC LIMIT ? OFFSET ?
    `).all(...params, lim, offset));

    res.json({ total, page: pg, limit: lim, books: rows });
  });

  app.get('/api/books/:id', async (req, res) => {
    const row = (await db.prepare('SELECT * FROM simulation_books WHERE id = ? OR simId = ?').get(req.params.id, req.params.id));
    if (!row) return res.status(404).json({ error: 'Simulation book not found' });
    const questions = (await db.prepare('SELECT * FROM quiz_questions WHERE bookId = ? ORDER BY orderIndex ASC').all(row.id))
      .map(q => ({ ...q, options: JSON.parse(q.optionsJson), wrongExplanations: JSON.parse(q.wrongExplanationsJson) }));
    res.json({
      book: {
        ...row,
        keywords: JSON.parse(row.keywordsJson),
        edu: JSON.parse(row.eduJson),
        quiz: questions
      }
    });
  });

  // ---- Auth APIs ----
  app.post('/api/auth/register', async (req, res) => {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const role = req.body?.role === 'TEACHER' ? 'TEACHER' : 'STUDENT';
    if (name.length < 2 || !email.includes('@') || password.length < 6) {
      return res.status(400).json({ error: 'Valid name, email, and password (min 6 chars) are required.' });
    }
    const existing = (await db.prepare('SELECT id FROM users WHERE email = ?').get(email));
    if (existing) return res.status(409).json({ error: 'An account with that email already exists.' });

    const id = uid('usr');
    const now = new Date().toISOString();
    (await db.prepare(`
      INSERT INTO users (id, name, email, passwordHash, role, streakDays, lastActiveDate, createdAt)
      VALUES (?, ?, ?, ?, ?, 0, NULL, ?)
    `).run(id, name, email, hashPassword(password), role, now));

    (await gamification.ensureProfile(db, id, name));

    const user = { id, name, email, role, academicLevel: 'Undergraduate', streakDays: 0 };
    setSessionCookie(res, user);
    res.status(201).json({ user });
  });

  app.post('/api/auth/login', async (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const row = (await db.prepare('SELECT * FROM users WHERE email = ?').get(email));
    if (!row || !verifyPassword(password, row.passwordHash)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    const profile = (await gamification.ensureProfile(db, row.id, row.name));
    const streakDays = profile.currentStreak;
    const user = { id: row.id, name: row.name, email: row.email, role: row.role, academicLevel: row.academicLevel, streakDays };
    setSessionCookie(res, user);
    res.json({ user });
  });

  app.post('/api/auth/logout', (_req, res) => {
    res.setHeader('Set-Cookie', 'nova_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0');
    res.json({ ok: true });
  });

  app.get('/api/auth/me', (req, res) => {
    res.json({ user: req.user || null });
  });

  // ---- Learning Shelf, Progress, Experiments & Quizzes ----
  app.get('/api/dashboard', requireAuth, async (req, res) => {
    const uidUser = req.user.id;
    const shelfBookIds = (await db.prepare('SELECT bookId FROM saved_books WHERE userId = ? ORDER BY createdAt DESC').all(uidUser)).map(r => r.bookId);
    const progress = (await db.prepare('SELECT bookId, viewedIntro, ranSimulation, experimentSaved, challengeCompleted, quizPassed, bestQuizScore, completionPct FROM user_progress WHERE userId = ?')
      .all(uidUser)).map(p => ({
        ...p,
        viewedIntro: !!p.viewedIntro,
        ranSimulation: !!p.ranSimulation,
        experimentSaved: !!p.experimentSaved,
        challengeCompleted: !!p.challengeCompleted,
        quizPassed: !!p.quizPassed
      }));
    const experiments = (await db.prepare('SELECT * FROM experiment_results WHERE userId = ? ORDER BY timestamp DESC LIMIT 50')
      .all(uidUser)).map(e => ({
        id: e.id, bookId: e.bookId, title: e.title, subjectName: e.subjectName,
        inputs: JSON.parse(e.inputsJson), metrics: JSON.parse(e.metricsJson),
        challengePassed: !!e.challengePassed, timestamp: e.timestamp
      }));
    const quizzes = (await db.prepare('SELECT * FROM quiz_attempts WHERE userId = ? ORDER BY timestamp DESC LIMIT 50')
      .all(uidUser)).map(q => ({
        id: q.id, bookId: q.bookId, title: q.title, subjectName: q.subjectName,
        score: q.score, totalQuestions: q.totalQuestions, answers: JSON.parse(q.answersJson),
        passed: !!q.passed, timestamp: q.timestamp
      }));
    const achievements = (await db.prepare(`
      SELECT a.code, a.title, a.description, ua.unlockedAt
      FROM user_achievements ua JOIN achievements a ON a.id = ua.achievementId
      WHERE ua.userId = ?
    `).all(uidUser));
    const joinedAssignments = (await db.prepare(`
      SELECT ta.id, ta.joinCode, ta.bookId, ta.title, ta.instructions, s.status, s.grade, s.teacherFeedback
      FROM assignment_submissions s JOIN teacher_assignments ta ON ta.id = s.assignmentId
      WHERE s.studentId = ? ORDER BY s.updatedAt DESC
    `).all(uidUser));

    res.json({
      shelfBookIds, progress, experiments, quizzes, achievements, joinedAssignments,
      streakDays: req.user.streakDays || 0,
      gamification: (await gamification.buildDashboard(db, uidUser))
    });
  });

  app.get('/api/gamification/dashboard', requireStudent, async (req, res) => {
    res.json({ dashboard: (await gamification.buildDashboard(db, req.user.id)) });
  });

  app.get('/api/leaderboard', requireStudent, async (req, res) => {
    try { res.json((await gamification.leaderboard(db, req.user.id, req.query))); }
    catch (error) { res.status(error.status || 400).json({ error: error.message }); }
  });

  app.get('/api/leaderboard/history', requireStudent, async (req, res) => {
    res.json({ weeks: (await gamification.weeklyHistory(db, req.user.id, req.query.weeks)) });
  });

  app.post('/api/gamification/preferences', requireStudent, async (req, res) => {
    try { res.json({ preferences: (await gamification.setPreferences(db, req.user.id, req.body || {})) }); }
    catch (error) { res.status(error.status || 400).json({ error: error.message }); }
  });

  app.get('/api/gamification/notifications', requireStudent, async (req, res) => {
    const limit = Math.max(1, Math.min(50, Number.parseInt(req.query.limit, 10) || 20));
    const notifications = (await db.prepare(`SELECT id,type,title,body,payloadJson,createdAt,readAt FROM gamification_notifications
      WHERE userId=? ORDER BY createdAt DESC LIMIT ?`).all(req.user.id, limit))
      .map(item => ({ ...item, payload: JSON.parse(item.payloadJson) }));
    res.json({ notifications });
  });

  app.post('/api/gamification/notifications/read', requireStudent, async (req, res) => {
    const ids = Array.isArray(req.body?.ids) ? req.body.ids.map(String).slice(0, 50) : [];
    const now = new Date().toISOString();
    if (ids.length) {
      const marks = ids.map(() => '?').join(',');
      (await db.prepare(`UPDATE gamification_notifications SET readAt=? WHERE userId=? AND id IN (${marks})`).run(now, req.user.id, ...ids));
    } else {
      (await db.prepare('UPDATE gamification_notifications SET readAt=? WHERE userId=? AND readAt IS NULL').run(now, req.user.id));
    }
    res.json({ ok: true });
  });

  app.post('/api/objectives/complete', requireStudent, async (req, res) => {
    const book = catalog.getById(req.body?.bookId);
    if (!book) return res.status(404).json({ error: 'Unknown bookId' });
    const index = Number(req.body?.objectiveIndex);
    try { res.json((await gamification.completeObjective(db, req.user.id, book, index))); }
    catch (error) { res.status(error.status || 400).json({ error: error.message }); }
  });

  app.post('/api/shelf', requireAuth, async (req, res) => {
    const bookId = String(req.body?.bookId || '');
    if (!catalog.getById(bookId)) return res.status(404).json({ error: 'Unknown bookId' });
    (await db.prepare('INSERT OR IGNORE INTO saved_books (id, userId, bookId, createdAt) VALUES (?, ?, ?, ?)').run(uid('sb'), req.user.id, bookId, new Date().toISOString()));
    res.json({ ok: true });
  });

  app.delete('/api/shelf/:bookId', requireAuth, async (req, res) => {
    (await db.prepare('DELETE FROM saved_books WHERE userId = ? AND bookId = ?').run(req.user.id, req.params.bookId));
    res.json({ ok: true });
  });

  app.post('/api/shelf/sync', requireAuth, async (req, res) => {
    const ids = Array.isArray(req.body?.bookIds) ? req.body.bookIds : [];
    const ins = db.prepare('INSERT OR IGNORE INTO saved_books (id, userId, bookId, createdAt) VALUES (?, ?, ?, ?)');
    const now = new Date().toISOString();
    for (const id of ids) {
      if (catalog.getById(id)) await ins.run(uid('sb'), req.user.id, id, now);
    }
    res.json({ ok: true });
  });

  app.post('/api/progress', requireAuth, async (req, res) => {
    const bookId = String(req.body?.bookId || '');
    if (!catalog.getById(bookId)) return res.status(404).json({ error: 'Unknown bookId' });
    const cur = (await db.prepare('SELECT * FROM user_progress WHERE userId = ? AND bookId = ?').get(req.user.id, bookId));
    const viewedIntro = cur?.viewedIntro || req.body?.viewedIntro ? 1 : 0;
    const ranSimulation = cur?.ranSimulation || req.body?.ranSimulation ? 1 : 0;
    const experimentSaved = cur?.experimentSaved || req.body?.experimentSaved ? 1 : 0;
    const challengeCompleted = cur?.challengeCompleted || req.body?.challengeCompleted ? 1 : 0;
    const quizPassed = cur?.quizPassed || req.body?.quizPassed ? 1 : 0;
    const pct = (viewedIntro ? 25 : 0) + (ranSimulation ? 35 : 0) + (challengeCompleted ? 20 : 0) + (quizPassed ? 20 : 0);
    const now = new Date().toISOString();

    if (cur) {
      (await db.prepare(`
        UPDATE user_progress
        SET viewedIntro=?, ranSimulation=?, experimentSaved=?, challengeCompleted=?, quizPassed=?, completionPct=?, updatedAt=?
        WHERE id=?
      `).run(viewedIntro, ranSimulation, experimentSaved, challengeCompleted, quizPassed, pct, now, cur.id));
    } else {
      (await db.prepare(`
        INSERT INTO user_progress (id, userId, bookId, viewedIntro, ranSimulation, experimentSaved, challengeCompleted, quizPassed, completionPct, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(uid('prg'), req.user.id, bookId, viewedIntro, ranSimulation, experimentSaved, challengeCompleted, quizPassed, pct, now));
    }
    res.json({ ok: true, completionPct: pct });
  });

  app.post('/api/experiments', requireAuth, async (req, res) => {
    const book = catalog.getById(req.body?.bookId);
    if (!book) return res.status(404).json({ error: 'Unknown bookId' });
    if (req.user.role !== 'STUDENT') {
      const id = req.body?.id && String(req.body.id).startsWith('exp_') ? String(req.body.id) : uid('exp');
      const now = new Date().toISOString();
      (await db.prepare(`INSERT OR REPLACE INTO experiment_results (id,userId,bookId,title,subjectName,inputsJson,metricsJson,challengePassed,timestamp)
        VALUES (?,?,?,?,?,?,?,?,?)`).run(id, req.user.id, book.id, book.title, book.subjectName,
        JSON.stringify(req.body?.inputs || {}), JSON.stringify(req.body?.metrics || []), req.body?.challengePassed ? 1 : 0, now));
      return res.status(201).json({ id });
    }
    try { res.status(201).json((await gamification.completeExperiment(db, req.user.id, book, req.body || {}))); }
    catch (error) { res.status(error.status || 400).json({ error: error.message }); }
  });

  app.post('/api/quizzes/attempt', requireAuth, async (req, res) => {
    const book = catalog.getById(req.body?.bookId);
    if (!book) return res.status(404).json({ error: 'Unknown bookId' });
    const submitted = req.body?.answers;
    const answers = Array.isArray(submitted)
      ? submitted
      : (book.quiz || []).map((_question, index) => submitted?.[index] ?? submitted?.[String(index)]);
    if (req.user.role !== 'STUDENT') {
      const questions = book.quiz || [];
      let score = 0;
      questions.forEach((question, index) => { if (Number(answers[index]) === question.correctIndex) score++; });
      const totalQuestions = questions.length;
      const passed = totalQuestions > 0 && score / totalQuestions >= 0.6;
      const id = uid('qz');
      const now = new Date().toISOString();
      (await db.prepare(`INSERT INTO quiz_attempts (id,userId,bookId,title,subjectName,score,totalQuestions,answersJson,passed,timestamp)
        VALUES (?,?,?,?,?,?,?,?,?,?)`).run(id, req.user.id, book.id, book.title, book.subjectName, score, totalQuestions, JSON.stringify(answers), passed ? 1 : 0, now));
      return res.status(201).json({ id, score, totalQuestions, passed, rewards: [], unlocked: [] });
    }
    try { res.status(201).json((await gamification.completeQuiz(db, req.user.id, book, answers))); }
    catch (error) { res.status(error.status || 400).json({ error: error.message }); }
  });

  // ---- NOVA AI Tutor API ----
  app.post('/api/tutor', async (req, res) => {
    try {
      const result = await askTutor(req.body || {});
      res.json(result);
    } catch (err) {
      res.status(err.status || 400).json({
        error: err.message || 'Tutor request failed.',
        code: err.code || 'TUTOR_REQUEST_FAILED',
        ...(err.providerStatus ? { providerStatus: err.providerStatus } : {})
      });
    }
  });

  // ---- Teacher & Student Assignment APIs ----
  app.post('/api/teacher/assignments', requireTeacher, async (req, res) => {
    const book = catalog.getById(req.body?.bookId);
    const title = String(req.body?.title || '').trim();
    const instructions = String(req.body?.instructions || '').trim();
    if (!book || title.length < 3 || instructions.length < 5) {
      return res.status(400).json({ error: 'Valid simulation book, title, and instructions are required.' });
    }
    const prefix = (book.subjectSlug || 'NV').slice(0, 3).toUpperCase();
    const joinCode = `${prefix}${crypto.randomBytes(2).toString('hex').toUpperCase()}`.slice(0, 6);
    const id = uid('asg');
    const now = new Date().toISOString();
    (await db.prepare(`
      INSERT INTO teacher_assignments (id, teacherId, joinCode, bookId, title, instructions, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(id, req.user.id, joinCode, book.id, title, instructions, now));
    res.status(201).json({ assignment: { id, teacherId: req.user.id, joinCode, bookId: book.id, title, instructions, createdAt: now, submissions: [] } });
  });

  app.get('/api/teacher/assignments', requireTeacher, async (req, res) => {
    const list = (await db.prepare('SELECT * FROM teacher_assignments WHERE teacherId = ? ORDER BY createdAt DESC').all(req.user.id));
    const subStmt = db.prepare(`
      SELECT s.*, u.name AS studentName, u.email AS studentEmail
      FROM assignment_submissions s JOIN users u ON u.id = s.studentId
      WHERE s.assignmentId = ? ORDER BY s.updatedAt DESC
    `);
    const assignments = await Promise.all(list.map(async a => ({ ...a, submissions: await subStmt.all(a.id) })));
    res.json({ assignments });
  });

  app.post('/api/teacher/submissions/:id/feedback', requireTeacher, async (req, res) => {
    const sub = (await db.prepare(`
      SELECT s.id, ta.teacherId FROM assignment_submissions s
      JOIN teacher_assignments ta ON ta.id = s.assignmentId
      WHERE s.id = ?
    `).get(req.params.id));
    if (!sub) return res.status(404).json({ error: 'Submission not found' });
    if (sub.teacherId !== req.user.id) return res.status(403).json({ error: 'Not authorized for this assignment' });
    const grade = String(req.body?.grade || '').trim();
    const feedback = String(req.body?.feedback || '').trim();
    (await db.prepare('UPDATE assignment_submissions SET grade=?, teacherFeedback=?, status=?, updatedAt=? WHERE id=?')
      .run(grade, feedback, 'GRADED', new Date().toISOString(), sub.id));
    res.json({ ok: true });
  });

  app.get('/api/student/assignments', requireAuth, async (req, res) => {
    const rows = (await db.prepare(`
      SELECT ta.id, ta.joinCode, ta.bookId, ta.title, ta.instructions, s.status, s.grade, s.teacherFeedback, s.quizScore, s.notes
      FROM assignment_submissions s JOIN teacher_assignments ta ON ta.id = s.assignmentId
      WHERE s.studentId = ? ORDER BY s.updatedAt DESC
    `).all(req.user.id));
    res.json({ assignments: rows });
  });

  app.post('/api/student/assignments/join', requireAuth, async (req, res) => {
    const code = String(req.body?.joinCode || '').trim().toUpperCase();
    const assign = (await db.prepare('SELECT * FROM teacher_assignments WHERE joinCode = ?').get(code));
    if (!assign) return res.status(404).json({ error: `No assignment found for join code "${code}".` });
    (await db.prepare(`
      INSERT OR IGNORE INTO assignment_submissions (id, assignmentId, studentId, status, updatedAt)
      VALUES (?, ?, ?, 'JOINED', ?)
    `).run(uid('sub'), assign.id, req.user.id, new Date().toISOString()));
    res.json({ ok: true, assignment: assign });
  });

  app.post('/api/student/assignments/:id/submit', requireAuth, async (req, res) => {
    const sub = (await db.prepare('SELECT * FROM assignment_submissions WHERE assignmentId = ? AND studentId = ?').get(req.params.id, req.user.id));
    if (!sub) return res.status(404).json({ error: 'Join this assignment before submitting.' });
    const notes = String(req.body?.notes || '').trim();
    const quizScore = req.body?.quizScore ? String(req.body.quizScore) : null;
    const experimentId = req.body?.experimentId ? String(req.body.experimentId) : null;
    (await db.prepare('UPDATE assignment_submissions SET notes=?, quizScore=?, experimentId=?, status=?, updatedAt=? WHERE id=?')
      .run(notes, quizScore, experimentId, 'SUBMITTED', new Date().toISOString(), sub.id));
    res.json({ ok: true });
  });

  // ---- Strictly Allowlisted Static Assets ----
  app.use('/css', express.static(path.join(ROOT_DIR, 'css')));
  app.use('/js', express.static(path.join(ROOT_DIR, 'js')));
  app.use('/vendor/three', express.static(path.join(ROOT_DIR, 'node_modules', 'three', 'build')));
  app.use('/vendor/three-addons', express.static(path.join(ROOT_DIR, 'node_modules', 'three', 'examples', 'jsm')));
  app.get(['/', '/index.html'], (_req, res) => {
    res.sendFile(path.join(ROOT_DIR, 'index.html'));
  });

  return app;
}

const app = createApp();

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`NOVA AI simulation platform running at http://${HOST}:${PORT}`);
  });
}

module.exports = app;
module.exports.createApp = createApp;

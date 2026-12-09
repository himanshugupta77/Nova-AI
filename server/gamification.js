const crypto = require('crypto');
const catalog = require('../js/data/index.js');

const WEEK_TIME_ZONE = process.env.LEADERBOARD_TIMEZONE || 'UTC';
const DAILY_GOAL_TARGET = 3;
const REWARDS = Object.freeze({
  objective: 25,
  guidedExperiment: 30,
  quiz: 20,
  quiz80: 10,
  quizPerfect: 20,
  bookComplete: 100,
  subjectComplete: 250,
  dailyGoal: 15
});

const LEVELS = Object.freeze([
  { level: 1, title: 'Beginner', xp: 0 },
  { level: 2, title: 'Explorer', xp: 100 },
  { level: 3, title: 'Learner', xp: 250 },
  { level: 4, title: 'Scholar', xp: 500 },
  { level: 5, title: 'Researcher', xp: 900 },
  { level: 6, title: 'Expert', xp: 1400 },
  { level: 7, title: 'Scientist', xp: 2100 },
  { level: 8, title: 'Master', xp: 3000 },
  { level: 9, title: 'Grandmaster', xp: 4200 },
  { level: 10, title: 'NOVA Legend', xp: 6000 }
]);

const ACHIEVEMENTS = [
  ['first-chapter', 'First Chapter', 'Complete a learning objective.', 'learning', '📘', 25, 'objectives', 1],
  ['curious-mind', 'Curious Mind', 'Complete 5 learning objectives.', 'learning', '🔎', 25, 'objectives', 5],
  ['knowledge-seeker', 'Knowledge Seeker', 'Complete 25 learning objectives.', 'learning', '🧠', 50, 'objectives', 25],
  ['book-explorer', 'Book Explorer', 'Complete all learning objectives in 10 books.', 'learning', '📚', 75, 'booksCompleted', 10],
  ['multidisciplinary-learner', 'Multidisciplinary Learner', 'Complete an objective in all 8 subjects.', 'learning', '🌐', 100, 'subjectsTouched', 8],
  ['streak-3', 'Getting Started', 'Complete meaningful learning on 3 consecutive days.', 'streak', '🔥', 20, 'streakDays', 3],
  ['streak-7', 'Consistent Learner', 'Complete meaningful learning on 7 consecutive days.', 'streak', '🔥', 35, 'streakDays', 7],
  ['streak-14', 'Dedicated Student', 'Complete meaningful learning on 14 consecutive days.', 'streak', '🔥', 50, 'streakDays', 14],
  ['streak-30', 'Learning Champion', 'Complete meaningful learning on 30 consecutive days.', 'streak', '🏅', 100, 'streakDays', 30],
  ['streak-60', '60-Day Streak', 'Complete meaningful learning on 60 consecutive days.', 'streak', '🏆', 150, 'streakDays', 60],
  ['streak-100', 'Unstoppable', 'Complete meaningful learning on 100 consecutive days.', 'streak', '⚡', 250, 'streakDays', 100],
  ['streak-365', 'NOVA Legend', 'Complete meaningful learning on 365 consecutive days.', 'streak', '🌟', 500, 'streakDays', 365],
  ['first-quiz', 'First Success', 'Complete your first topic quiz.', 'quiz', '✅', 20, 'quizBooks', 1],
  ['quick-thinker', 'Quick Thinker', 'Score at least 80% on a topic quiz.', 'quiz', '💡', 25, 'highQuizBooks', 1],
  ['perfect-score', 'Perfect Score', 'Earn a perfect score on a topic quiz.', 'quiz', '💯', 50, 'perfectQuizBooks', 1],
  ['quiz-champion', 'Quiz Champion', 'Complete quizzes in 25 different books.', 'quiz', '🏆', 75, 'quizBooks', 25],
  ['master-of-knowledge', 'Master of Knowledge', 'Score at least 80% in 10 different books.', 'quiz', '🎓', 100, 'highQuizBooks', 10],
  ['first-experiment', 'First Experiment', 'Save a simulation experiment in a book.', 'simulation', '🧪', 25, 'experiments', 1],
  ['scientist-in-action', 'Scientist in Action', 'Save experiments in 10 different books.', 'simulation', '🔬', 75, 'experiments', 10],
  ['simulation-explorer', 'Simulation Explorer', 'Complete 25 learning objectives.', 'simulation', '🚀', 50, 'objectives', 25],
  ...catalog.SUBJECTS.map(subject => [
    `${subject.slug}-explorer`, `${subject.name} Explorer`, `Complete a learning objective in ${subject.name}.`,
    'subject', '🧭', 30, `subject:${subject.name}`, 1
  ]),
  ...catalog.SUBJECTS.map(subject => [
    `${subject.slug}-master`, `${subject.name} Master`, `Complete every listed learning objective across ${subject.name} books.`,
    'mastery', '🏅', 150, `mastery:${subject.name}`, 1
  ])
].map(([code, title, description, category, icon, xpReward, metric, target]) => ({
  code, title, description, category, icon, xpReward, metric, target
}));

function uid(prefix) {
  return `${prefix}_${crypto.randomBytes(8).toString('hex')}`;
}

async function transaction(db, fn) {
  return db.transaction(fn);
}

async function ensureColumn(db, table, name, definition) {
  const columns = await db.prepare(`PRAGMA table_info(${table})`).all();
  if (!columns.some(column => column.name === name)) await db.exec(`ALTER TABLE ${table} ADD COLUMN ${name} ${definition}`);
}

async function bootstrap(db) {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS gamification_profiles (
      userId TEXT PRIMARY KEY,
      xpTotal INTEGER NOT NULL DEFAULT 0,
      currentStreak INTEGER NOT NULL DEFAULT 0,
      longestStreak INTEGER NOT NULL DEFAULT 0,
      lastActivityDate TEXT,
      lastQualifiedAt TEXT,
      timezone TEXT NOT NULL DEFAULT 'UTC',
      leaderboardOptIn INTEGER NOT NULL DEFAULT 0,
      publicName TEXT,
      avatar TEXT NOT NULL DEFAULT '🚀',
      notificationsEnabled INTEGER NOT NULL DEFAULT 1,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS xp_ledger (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      eventKey TEXT NOT NULL,
      sourceType TEXT NOT NULL,
      sourceId TEXT,
      subjectName TEXT,
      xp INTEGER NOT NULL CHECK (xp > 0),
      reason TEXT NOT NULL,
      weekStart TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(userId, eventKey)
    );
    CREATE INDEX IF NOT EXISTS xp_ledger_week_idx ON xp_ledger(weekStart, subjectName, userId);
    CREATE TABLE IF NOT EXISTS learning_activities (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      eventKey TEXT NOT NULL,
      activityType TEXT NOT NULL,
      bookId TEXT,
      subjectName TEXT,
      localDate TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY(bookId) REFERENCES simulation_books(id) ON DELETE SET NULL,
      UNIQUE(userId, eventKey)
    );
    CREATE INDEX IF NOT EXISTS learning_activities_day_idx ON learning_activities(userId, localDate);
    CREATE TABLE IF NOT EXISTS user_objectives (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      bookId TEXT NOT NULL,
      objectiveIndex INTEGER NOT NULL,
      completedAt TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY(bookId) REFERENCES simulation_books(id) ON DELETE CASCADE,
      UNIQUE(userId, bookId, objectiveIndex)
    );
    CREATE TABLE IF NOT EXISTS daily_learning_goals (
      userId TEXT NOT NULL,
      localDate TEXT NOT NULL,
      target INTEGER NOT NULL DEFAULT 3,
      progress INTEGER NOT NULL DEFAULT 0,
      completedAt TEXT,
      PRIMARY KEY(userId, localDate),
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS gamification_notifications (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      eventKey TEXT NOT NULL,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      payloadJson TEXT NOT NULL DEFAULT '{}',
      createdAt TEXT NOT NULL,
      readAt TEXT,
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(userId, eventKey)
    );
    CREATE TABLE IF NOT EXISTS weekly_competition_results (
      weekStart TEXT NOT NULL,
      userId TEXT NOT NULL,
      xp INTEGER NOT NULL,
      position INTEGER NOT NULL,
      capturedAt TEXT NOT NULL,
      PRIMARY KEY(weekStart, userId),
      FOREIGN KEY(userId) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
  await ensureColumn(db, 'achievements', 'category', "TEXT NOT NULL DEFAULT 'learning'");
  await ensureColumn(db, 'achievements', 'icon', "TEXT NOT NULL DEFAULT '✦'");
  await ensureColumn(db, 'achievements', 'xpReward', 'INTEGER NOT NULL DEFAULT 0');
  await ensureColumn(db, 'achievements', 'thresholdJson', "TEXT NOT NULL DEFAULT '{}'");

  const now = new Date().toISOString();
  (await db.prepare(`
    INSERT OR IGNORE INTO gamification_profiles (userId, xpTotal, currentStreak, longestStreak, publicName, createdAt, updatedAt)
    SELECT id, 0, 0, 0, 'Learner-' || upper(substr(hex(randomblob(4)),1,6)), ?, ? FROM users
  `).run(now, now));
  const ins = db.prepare(`
    INSERT OR IGNORE INTO achievements (id, code, title, description, category, icon, xpReward, thresholdJson)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const achievement of ACHIEVEMENTS) {
    await ins.run(`ach_${achievement.code}`, achievement.code, achievement.title, achievement.description,
      achievement.category, achievement.icon, achievement.xpReward,
      JSON.stringify({ metric: achievement.metric, target: achievement.target }));
    await db.prepare(`UPDATE achievements SET title=?, description=?, category=?, icon=?, xpReward=?, thresholdJson=? WHERE code=?`)
      .run(achievement.title, achievement.description, achievement.category, achievement.icon, achievement.xpReward,
        JSON.stringify({ metric: achievement.metric, target: achievement.target }), achievement.code);
  }
}

async function ensureProfile(db, userId, name = '') {
  const now = new Date().toISOString();
  const publicAlias = `Learner-${String(userId).replace(/[^a-z0-9]/gi, '').slice(-4).toUpperCase() || crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  (await db.prepare(`INSERT OR IGNORE INTO gamification_profiles (userId, publicName, createdAt, updatedAt) VALUES (?, ?, ?, ?)`)
    .run(userId, publicAlias, now, now));
  (await db.prepare(`UPDATE gamification_profiles SET publicName=COALESCE(publicName, ?), updatedAt=? WHERE userId=?`).run(publicAlias, now, userId));
  return (await db.prepare('SELECT * FROM gamification_profiles WHERE userId=?').get(userId));
}

function validTimeZone(value) {
  const zone = String(value || 'UTC').slice(0, 80);
  try { new Intl.DateTimeFormat('en', { timeZone: zone }); return zone; } catch { return 'UTC'; }
}

function localDate(date = new Date(), timezone = 'UTC') {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: validTimeZone(timezone), year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(date);
  const part = Object.fromEntries(parts.map(item => [item.type, item.value]));
  return `${part.year}-${part.month}-${part.day}`;
}

function dateDiff(a, b) {
  const parse = value => {
    const [y, m, d] = value.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((parse(b) - parse(a)) / 86400000);
}

function weekStart(date = new Date(), timezone = WEEK_TIME_ZONE) {
  const day = localDate(date, timezone);
  const [year, month, dateNumber] = day.split('-').map(Number);
  const utc = new Date(Date.UTC(year, month - 1, dateNumber));
  const dayOfWeek = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() - dayOfWeek + 1);
  return utc.toISOString().slice(0, 10);
}

function shiftDate(day, amount) {
  const [year, month, dateNumber] = day.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, dateNumber + amount));
  return date.toISOString().slice(0, 10);
}

function levelForXp(xp) {
  let index = 0;
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].xp) index = i;
  const current = LEVELS[index];
  const next = LEVELS[index + 1] || null;
  const progress = next ? Math.max(0, Math.min(1, (xp - current.xp) / (next.xp - current.xp))) : 1;
  return { ...current, nextXp: next?.xp ?? current.xp, nextTitle: next?.title || null, progress };
}

async function insertNotification(db, userId, eventKey, type, title, body, payload = {}) {
  const profile = (await db.prepare('SELECT notificationsEnabled FROM gamification_profiles WHERE userId=?').get(userId));
  if (!profile?.notificationsEnabled) return;
  (await db.prepare(`INSERT OR IGNORE INTO gamification_notifications (id,userId,eventKey,type,title,body,payloadJson,createdAt)
    VALUES (?,?,?,?,?,?,?,?)`).run(uid('ntf'), userId, eventKey, type, title, body, JSON.stringify(payload), new Date().toISOString()));
}

async function grantXp(db, userId, { eventKey, sourceType, sourceId = null, subjectName = null, xp, reason }) {
  if (!Number.isInteger(xp) || xp <= 0) return null;
  const now = new Date();
  const before = (await ensureProfile(db, userId));
  const beforeLevel = levelForXp(before.xpTotal);
  const result = (await db.prepare(`INSERT OR IGNORE INTO xp_ledger (id,userId,eventKey,sourceType,sourceId,subjectName,xp,reason,weekStart,createdAt)
    VALUES (?,?,?,?,?,?,?,?,?,?)`).run(uid('xp'), userId, eventKey, sourceType, sourceId, subjectName, xp, reason, weekStart(now), now.toISOString()));
  if (!result.changes) return null;
  (await db.prepare('UPDATE gamification_profiles SET xpTotal=xpTotal+?, updatedAt=? WHERE userId=?').run(xp, now.toISOString(), userId));
  const after = (await db.prepare('SELECT xpTotal FROM gamification_profiles WHERE userId=?').get(userId));
  const afterLevel = levelForXp(after.xpTotal);
  (await insertNotification(db, userId, `xp:${eventKey}`, 'xp', `+${xp} XP`, reason, { xp, sourceType, sourceId }));
  const reward = { eventKey, xp, reason, totalXp: after.xpTotal, level: afterLevel.level, rankTitle: afterLevel.title };
  if (afterLevel.level > beforeLevel.level) {
    reward.levelUp = { from: beforeLevel.level, to: afterLevel.level, title: afterLevel.title };
    (await insertNotification(db, userId, `level:${afterLevel.level}`, 'level', `Level ${afterLevel.level} reached`, `You are now a NOVA ${afterLevel.title}.`, reward.levelUp));
  }
  return reward;
}

async function recordActivity(db, userId, { eventKey, activityType, bookId = null, subjectName = null }) {
  const profile = (await ensureProfile(db, userId));
  const now = new Date();
  const today = localDate(now, profile.timezone);
  const inserted = (await db.prepare(`INSERT OR IGNORE INTO learning_activities
    (id,userId,eventKey,activityType,bookId,subjectName,localDate,createdAt) VALUES (?,?,?,?,?,?,?,?)`)
    .run(uid('act'), userId, eventKey, activityType, bookId, subjectName, today, now.toISOString()));
  if (!inserted.changes) return { inserted: false, localDate: today, currentStreak: profile.currentStreak, goal: null, rewards: [] };

  const previousDate = profile.lastQualifiedAt ? localDate(new Date(profile.lastQualifiedAt), profile.timezone) : null;
  let current = profile.currentStreak;
  if (!previousDate) current = 1;
  else if (previousDate !== today) current = dateDiff(previousDate, today) === 1 ? current + 1 : 1;
  const longest = Math.max(profile.longestStreak, current);
  (await db.prepare(`UPDATE gamification_profiles SET currentStreak=?, longestStreak=?, lastActivityDate=?, lastQualifiedAt=?, updatedAt=? WHERE userId=?`)
    .run(current, longest, today, now.toISOString(), now.toISOString(), userId));
  (await db.prepare('UPDATE users SET streakDays=?, lastActiveDate=? WHERE id=?').run(current, today, userId));

  const progress = (await db.prepare('SELECT COUNT(*) AS count FROM learning_activities WHERE userId=? AND localDate=?').get(userId, today)).count;
  (await db.prepare(`INSERT OR IGNORE INTO daily_learning_goals (userId,localDate,target,progress) VALUES (?,?,?,?)`)
    .run(userId, today, DAILY_GOAL_TARGET, progress));
  const goal = (await db.prepare('SELECT * FROM daily_learning_goals WHERE userId=? AND localDate=?').get(userId, today));
  const rewards = [];
  if (goal.progress < progress || goal.target !== DAILY_GOAL_TARGET) {
    (await db.prepare('UPDATE daily_learning_goals SET target=?, progress=? WHERE userId=? AND localDate=?')
      .run(DAILY_GOAL_TARGET, progress, userId, today));
  }
  if (progress >= DAILY_GOAL_TARGET && !goal.completedAt) {
    (await db.prepare('UPDATE daily_learning_goals SET completedAt=? WHERE userId=? AND localDate=? AND completedAt IS NULL')
      .run(now.toISOString(), userId, today));
    const dailyReward = (await grantXp(db, userId, {
      eventKey: `daily-goal:${today}`, sourceType: 'daily-goal', sourceId: today,
      xp: REWARDS.dailyGoal, reason: 'Daily learning goal completed'
    }));
    if (dailyReward) rewards.push(dailyReward);
    (await insertNotification(db, userId, `daily-goal:${today}`, 'goal', 'Daily goal complete', `You completed ${DAILY_GOAL_TARGET} learning activities today.`, { progress, target: DAILY_GOAL_TARGET }));
  }
  if ([3, 7, 14, 30, 60, 100, 365].includes(current)) {
    (await insertNotification(db, userId, `streak:${current}`, 'streak', `${current}-day streak`, 'Your learning streak reached a new milestone.', { currentStreak: current }));
  }
  return { inserted: true, localDate: today, currentStreak: current, longestStreak: longest, goal: { target: DAILY_GOAL_TARGET, progress, completed: progress >= DAILY_GOAL_TARGET }, rewards };
}

async function computeMetrics(db, userId) {
  const profile = (await ensureProfile(db, userId));
  const objectiveRows = (await db.prepare(`SELECT uo.bookId, uo.objectiveIndex, sb.subjectName FROM user_objectives uo
    JOIN simulation_books sb ON sb.id=uo.bookId WHERE uo.userId=?`).all(userId));
  const objectiveByBook = new Map();
  const subjectObjectives = new Map();
  const subjectTouches = new Set();
  for (const row of objectiveRows) {
    if (!objectiveByBook.has(row.bookId)) objectiveByBook.set(row.bookId, new Set());
    objectiveByBook.get(row.bookId).add(row.objectiveIndex);
    subjectTouches.add(row.subjectName);
    subjectObjectives.set(row.subjectName, (subjectObjectives.get(row.subjectName) || 0) + 1);
  }
  let booksCompleted = 0;
  for (const [bookId, indices] of objectiveByBook) {
    const book = catalog.getById(bookId);
    const total = book?.edu?.objectives?.length || 0;
    if (total > 0 && indices.size >= total) booksCompleted++;
  }
  const quizRows = (await db.prepare(`SELECT bookId, MAX(CAST(score AS REAL)/CASE WHEN totalQuestions>0 THEN totalQuestions ELSE 1 END) AS best
    FROM quiz_attempts WHERE userId=? GROUP BY bookId`).all(userId));
  const quizBooks = quizRows.length;
  const highQuizBooks = quizRows.filter(row => row.best >= 0.8).length;
  const perfectQuizBooks = quizRows.filter(row => row.best >= 0.999999).length;
  const experiments = (await db.prepare(`SELECT COUNT(DISTINCT bookId) AS count FROM learning_activities WHERE userId=? AND activityType='experiment'`).get(userId)).count;
  const metrics = {
    objectives: objectiveRows.length,
    booksCompleted,
    subjectsTouched: subjectTouches.size,
    streakDays: profile.currentStreak,
    quizBooks,
    highQuizBooks,
    perfectQuizBooks,
    experiments
  };
  const subjectTargets = {};
  for (const subject of catalog.SUBJECTS) {
    const books = catalog.ALL_BOOKS.filter(book => book.subjectName === subject.name);
    const target = books.reduce((sum, book) => sum + (book.edu?.objectives?.length || 0), 0);
    const done = subjectObjectives.get(subject.name) || 0;
    metrics[`subject:${subject.name}`] = done > 0 ? 1 : 0;
    metrics[`mastery:${subject.name}`] = done;
    subjectTargets[`mastery:${subject.name}`] = target;
  }
  return { metrics, subjectTargets, objectiveByBook, subjectObjectives, quizRows };
}

async function refreshAchievements(db, userId) {
  const { metrics, subjectTargets } = (await computeMetrics(db, userId));
  const unlockedNow = [];
  for (const item of ACHIEVEMENTS) {
    const target = subjectTargets[item.metric] ?? item.target;
    if (!target || (metrics[item.metric] || 0) < target) continue;
    const result = (await db.prepare(`INSERT OR IGNORE INTO user_achievements (id,userId,achievementId,unlockedAt)
      SELECT ?, ?, id, ? FROM achievements WHERE code=?`).run(uid('ua'), userId, new Date().toISOString(), item.code));
    if (!result.changes) continue;
    const reward = (await grantXp(db, userId, {
      eventKey: `achievement:${item.code}`, sourceType: 'achievement', sourceId: item.code,
      xp: item.xpReward, reason: `Achievement unlocked: ${item.title}`
    }));
    (await insertNotification(db, userId, `achievement:${item.code}`, 'achievement', `Achievement unlocked — ${item.title}`, item.description, { code: item.code, icon: item.icon, xp: item.xpReward }));
    unlockedNow.push({ ...item, unlockedAt: new Date().toISOString(), reward });
  }
  return unlockedNow;
}

async function completeObjective(db, userId, book, objectiveIndex) {
  const objectives = Array.isArray(book.edu?.objectives) ? book.edu.objectives : [];
  if (!Number.isInteger(objectiveIndex) || objectiveIndex < 0 || objectiveIndex >= objectives.length) {
    const error = new Error('Unknown learning objective.'); error.status = 400; throw error;
  }
  return transaction(db, async () => {
    (await ensureProfile(db, userId));
    const now = new Date().toISOString();
    const inserted = (await db.prepare(`INSERT OR IGNORE INTO user_objectives (id,userId,bookId,objectiveIndex,completedAt)
      VALUES (?,?,?,?,?)`).run(uid('obj'), userId, book.id, objectiveIndex, now));
    if (!inserted.changes) return { completed: false, alreadyCompleted: true, rewards: [], unlocked: [] };
    const activity = (await recordActivity(db, userId, {
      eventKey: `objective:${book.id}:${objectiveIndex}`, activityType: 'objective', bookId: book.id, subjectName: book.subjectName
    }));
    const rewards = [(await grantXp(db, userId, {
      eventKey: `objective:${book.id}:${objectiveIndex}`, sourceType: 'objective', sourceId: `${book.id}:${objectiveIndex}`,
      subjectName: book.subjectName, xp: REWARDS.objective, reason: `${book.title} learning objective completed`
    })), ...activity.rewards].filter(Boolean);

    const bookDone = (await db.prepare('SELECT COUNT(*) AS count FROM user_objectives WHERE userId=? AND bookId=?').get(userId, book.id)).count;
    if (objectives.length > 0 && bookDone >= objectives.length) {
      const reward = (await grantXp(db, userId, {
        eventKey: `book-complete:${book.id}`, sourceType: 'book-complete', sourceId: book.id,
        subjectName: book.subjectName, xp: REWARDS.bookComplete, reason: `${book.title} completed`
      }));
      if (reward) rewards.push(reward);
    }
    const subjectBooks = catalog.ALL_BOOKS.filter(item => item.subjectName === book.subjectName);
    let subjectDone = true;
    for (const item of subjectBooks) {
      const total = item.edu?.objectives?.length || 0;
      if (!total) continue;
      const count = (await db.prepare('SELECT COUNT(*) AS count FROM user_objectives WHERE userId=? AND bookId=?').get(userId, item.id)).count;
      if (count < total) {
        subjectDone = false;
        break;
      }
    }
    if (subjectDone) {
      const slug = catalog.SUBJECTS.find(item => item.name === book.subjectName)?.slug || book.subjectName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const reward = (await grantXp(db, userId, {
        eventKey: `subject-complete:${slug}`, sourceType: 'subject-complete', sourceId: slug,
        subjectName: book.subjectName, xp: REWARDS.subjectComplete, reason: `${book.subjectName} objectives completed`
      }));
      if (reward) rewards.push(reward);
    }
    const unlocked = (await refreshAchievements(db, userId));
    unlocked.forEach(item => { if (item.reward) rewards.push(item.reward); });
    return {
      completed: true, alreadyCompleted: false, rewards, unlocked,
      objectiveIndices: (await db.prepare('SELECT objectiveIndex FROM user_objectives WHERE userId=? AND bookId=? ORDER BY objectiveIndex').all(userId, book.id)).map(row => row.objectiveIndex)
    };
  });
}

async function completeQuiz(db, userId, book, answers) {
  const questions = book.quiz || [];
  if (!questions.length || !Array.isArray(answers) || answers.length !== questions.length ||
      answers.some((answer, index) => !Number.isInteger(Number(answer)) || Number(answer) < 0 || Number(answer) >= (questions[index]?.options?.length || 0))) {
    const error = new Error('Answer every quiz question before submitting.'); error.status = 400; throw error;
  }
  let score = 0;
  questions.forEach((question, index) => { if (Number(answers[index]) === question.correctIndex) score++; });
  const percent = score / questions.length;
  return transaction(db, async () => {
    (await ensureProfile(db, userId));
    const now = new Date().toISOString();
    const priorQuiz = (await db.prepare('SELECT COUNT(*) AS count FROM quiz_attempts WHERE userId=? AND bookId=?').get(userId, book.id)).count;
    const id = uid('qz');
    (await db.prepare(`INSERT INTO quiz_attempts (id,userId,bookId,title,subjectName,score,totalQuestions,answersJson,passed,timestamp)
      VALUES (?,?,?,?,?,?,?,?,?,?)`).run(id, userId, book.id, book.title, book.subjectName, score, questions.length, JSON.stringify(answers), percent >= 0.6 ? 1 : 0, now));
    const cur = (await db.prepare('SELECT * FROM user_progress WHERE userId=? AND bookId=?').get(userId, book.id));
    const best = Math.max(cur?.bestQuizScore || 0, score);
    const passed = percent >= 0.6;
    const pct = (cur?.viewedIntro ? 25 : 0) + (cur?.ranSimulation ? 35 : 0) + (cur?.challengeCompleted ? 20 : 0) + ((cur?.quizPassed || passed) ? 20 : 0);
    if (cur) {
      (await db.prepare('UPDATE user_progress SET quizPassed=?,bestQuizScore=?,completionPct=?,updatedAt=? WHERE id=?').run((cur.quizPassed || passed) ? 1 : 0, best, pct, now, cur.id));
    } else {
      (await db.prepare(`INSERT INTO user_progress (id,userId,bookId,viewedIntro,ranSimulation,experimentSaved,challengeCompleted,quizPassed,bestQuizScore,completionPct,updatedAt)
        VALUES (?,?,?,1,0,0,0,?,?,?,?)`).run(uid('prg'), userId, book.id, passed ? 1 : 0, best, 45, now));
    }

    const rewards = [];
    if (!priorQuiz) {
      const activity = (await recordActivity(db, userId, { eventKey: `quiz:${book.id}`, activityType: 'quiz', bookId: book.id, subjectName: book.subjectName }));
      const reward = (await grantXp(db, userId, { eventKey: `quiz:${book.id}:complete`, sourceType: 'quiz', sourceId: book.id,
        subjectName: book.subjectName, xp: REWARDS.quiz, reason: `${book.title} quiz completed` }));
      if (reward) rewards.push(reward);
      rewards.push(...activity.rewards);
    }
    if (percent >= 0.8) {
      const reward = (await grantXp(db, userId, { eventKey: `quiz:${book.id}:score80`, sourceType: 'quiz-score', sourceId: book.id,
        subjectName: book.subjectName, xp: REWARDS.quiz80, reason: `80%+ score on ${book.title}` }));
      if (reward) rewards.push(reward);
    }
    if (percent >= 0.999999) {
      const reward = (await grantXp(db, userId, { eventKey: `quiz:${book.id}:perfect`, sourceType: 'quiz-perfect', sourceId: book.id,
        subjectName: book.subjectName, xp: REWARDS.quizPerfect, reason: `Perfect score on ${book.title}` }));
      if (reward) rewards.push(reward);
    }
    const unlocked = (await refreshAchievements(db, userId));
    unlocked.forEach(item => { if (item.reward) rewards.push(item.reward); });
    return { id, score, totalQuestions: questions.length, passed, rewards, unlocked };
  });
}

async function completeExperiment(db, userId, book, body) {
  const inputs = body?.inputs && typeof body.inputs === 'object' && !Array.isArray(body.inputs) ? body.inputs : null;
  const metrics = Array.isArray(body?.metrics) ? body.metrics.slice(0, 24) : [];
  if (!inputs || !metrics.length || metrics.some(metric => !metric || typeof metric.label !== 'string' || metric.label.length > 80 ||
      (typeof metric.value !== 'string' && typeof metric.value !== 'number') || String(metric.value).length > 120)) {
    const error = new Error('Save a simulation snapshot with its current inputs and calculated metrics.'); error.status = 400; throw error;
  }
  return transaction(db, async () => {
    (await ensureProfile(db, userId));
    const now = new Date().toISOString();
    const id = uid('exp');
    // The browser-provided challengePassed flag is retained for the notebook display,
    // but it never controls XP, streaks, achievements, or leaderboard scores.
    const claimedChallenge = body?.challengePassed ? 1 : 0;
    (await db.prepare(`INSERT INTO experiment_results (id,userId,bookId,title,subjectName,inputsJson,metricsJson,challengePassed,timestamp)
      VALUES (?,?,?,?,?,?,?,?,?)`).run(id, userId, book.id, book.title, book.subjectName, JSON.stringify(inputs), JSON.stringify(metrics), claimedChallenge, now));
    const prior = (await db.prepare(`SELECT COUNT(*) AS count FROM learning_activities WHERE userId=? AND activityType='experiment' AND bookId=?`).get(userId, book.id)).count;
    const rewards = [];
    if (!prior) {
      const activity = (await recordActivity(db, userId, { eventKey: `experiment:${book.id}`, activityType: 'experiment', bookId: book.id, subjectName: book.subjectName }));
      const reward = (await grantXp(db, userId, { eventKey: `experiment:${book.id}:first`, sourceType: 'experiment', sourceId: book.id,
        subjectName: book.subjectName, xp: REWARDS.guidedExperiment, reason: `First experiment saved for ${book.title}` }));
      if (reward) rewards.push(reward);
      rewards.push(...activity.rewards);
    }
    const cur = (await db.prepare('SELECT * FROM user_progress WHERE userId=? AND bookId=?').get(userId, book.id));
    if (cur) {
      (await db.prepare(`UPDATE user_progress SET experimentSaved=1,ranSimulation=1,updatedAt=? WHERE id=?`).run(now, cur.id));
    } else {
      (await db.prepare(`INSERT INTO user_progress (id,userId,bookId,viewedIntro,ranSimulation,experimentSaved,challengeCompleted,quizPassed,bestQuizScore,completionPct,updatedAt)
        VALUES (?,?,?,1,1,1,0,0,0,60,?)`).run(uid('prg'), userId, book.id, now));
    }
    const unlocked = (await refreshAchievements(db, userId));
    unlocked.forEach(item => { if (item.reward) rewards.push(item.reward); });
    return { id, timestamp: now, rewards, unlocked };
  });
}

async function buildDashboard(db, userId) {
  const user = (await db.prepare('SELECT id,name,role FROM users WHERE id=?').get(userId));
  const profile = (await ensureProfile(db, userId, user?.name));
  const today = localDate(new Date(), profile.timezone);
  const week = weekStart(new Date(), WEEK_TIME_ZONE);
  const goalCount = (await db.prepare('SELECT COUNT(*) AS count FROM learning_activities WHERE userId=? AND localDate=?').get(userId, today)).count;
  (await db.prepare(`INSERT OR IGNORE INTO daily_learning_goals (userId,localDate,target,progress,completedAt) VALUES (?,?,?,?,?)`)
    .run(userId, today, DAILY_GOAL_TARGET, goalCount, goalCount >= DAILY_GOAL_TARGET ? new Date().toISOString() : null));
  (await db.prepare(`UPDATE daily_learning_goals SET progress=?,target=? WHERE userId=? AND localDate=?`).run(goalCount, DAILY_GOAL_TARGET, userId, today));
  const goal = (await db.prepare('SELECT * FROM daily_learning_goals WHERE userId=? AND localDate=?').get(userId, today));
  const completed = (await db.prepare('SELECT objectiveIndex FROM user_objectives WHERE userId=? ORDER BY bookId,objectiveIndex').all(userId));
  const completedObjectives = {};
  for (const row of (await db.prepare('SELECT bookId,objectiveIndex FROM user_objectives WHERE userId=?').all(userId))) {
    (completedObjectives[row.bookId] ||= []).push(row.objectiveIndex);
  }
  const { metrics, subjectTargets } = (await computeMetrics(db, userId));
  const unlocked = new Map((await db.prepare(`SELECT a.code,ua.unlockedAt FROM user_achievements ua JOIN achievements a ON a.id=ua.achievementId WHERE ua.userId=?`).all(userId)).map(row => [row.code, row.unlockedAt]));
  const achievements = ACHIEVEMENTS.map(item => {
    const target = subjectTargets[item.metric] ?? item.target;
    const progress = Math.min(target, metrics[item.metric] || 0);
    return { ...item, target, progress, unlockedAt: unlocked.get(item.code) || null, unlocked: unlocked.has(item.code) };
  });
  const level = levelForXp(profile.xpTotal);
  const activityAgeDays = profile.lastActivityDate ? dateDiff(profile.lastActivityDate, today) : null;
  const currentStreak = activityAgeDays != null && activityAgeDays >= 0 && activityAgeDays <= 1 ? profile.currentStreak : 0;
  const activityDays = new Set((await db.prepare('SELECT DISTINCT localDate FROM learning_activities WHERE userId=? AND localDate>=? ORDER BY localDate')
    .all(userId, shiftDate(today, -6))).map(row => row.localDate));
  const weekCalendar = Array.from({ length: 7 }, (_, index) => {
    const date = shiftDate(today, index - 6);
    return { date, active: activityDays.has(date), isToday: date === today };
  });
  const recentRewards = (await db.prepare('SELECT xp,reason,sourceType,subjectName,createdAt FROM xp_ledger WHERE userId=? ORDER BY createdAt DESC LIMIT 12').all(userId));
  const currentWeekXp = (await db.prepare('SELECT COALESCE(SUM(xp),0) AS xp FROM xp_ledger WHERE userId=? AND weekStart=?').get(userId, week)).xp;
  const stats = (await computeMetrics(db, userId)).metrics;
  const groupRows = (await db.prepare(`SELECT DISTINCT ta.id,ta.title,ta.bookId FROM assignment_submissions s
    JOIN teacher_assignments ta ON ta.id=s.assignmentId WHERE s.studentId=? ORDER BY ta.createdAt DESC`).all(userId));
  const notificationCount = (await db.prepare('SELECT COUNT(*) AS count FROM gamification_notifications WHERE userId=? AND readAt IS NULL').get(userId)).count;
  return {
    profile: {
      publicName: profile.publicName || user?.name || 'Student', avatar: profile.avatar, leaderboardOptIn: !!profile.leaderboardOptIn,
      notificationsEnabled: !!profile.notificationsEnabled, timezone: profile.timezone,
      xpTotal: profile.xpTotal, level: level.level, rankTitle: level.title,
      nextLevelXp: level.nextXp, nextLevelTitle: level.nextTitle, levelProgress: level.progress,
      currentStreak, longestStreak: profile.longestStreak,
      todayActive: profile.lastActivityDate === today, lastActivityDate: profile.lastActivityDate,
      currentWeekXp, leaderboardTimezone: WEEK_TIME_ZONE
    },
    stats,
    dailyGoal: { date: today, target: DAILY_GOAL_TARGET, progress: Math.min(goalCount, DAILY_GOAL_TARGET), completed: Boolean(goal.completedAt), rewardXp: REWARDS.dailyGoal },
    weekCalendar,
    nextStreakMilestone: [3, 7, 14, 30, 60, 100, 365].find(value => value > currentStreak) || null,
    achievements,
    recentRewards,
    completedObjectives,
    cohorts: groupRows,
    notificationCount,
    rewardConfig: REWARDS
  };
}

function publicEntry(row) {
  const level = levelForXp(row.xpTotal);
  return {
    userId: row.userId, displayName: row.publicName || 'Student', avatar: row.avatar || '🚀',
    level: level.level, rankTitle: level.title, xp: row.xp,
    chaptersCompleted: row.chaptersCompleted || 0, currentStreak: row.currentStreak || 0,
    position: row.position
  };
}

async function leaderboard(db, userId, options = {}) {
  const period = ['weekly', 'all-time', 'subject', 'class'].includes(options.period) ? options.period : 'weekly';
  const page = Math.max(1, Math.min(100000, Number.parseInt(options.page, 10) || 1));
  const limit = Math.max(1, Math.min(50, Number.parseInt(options.limit, 10) || 20));
  const offset = (page - 1) * limit;
  const search = String(options.search || '').trim().slice(0, 48);
  const subject = String(options.subject || '').slice(0, 80);
  const week = /^\d{4}-\d{2}-\d{2}$/.test(String(options.weekStart || '')) ? String(options.weekStart) : weekStart(new Date(), WEEK_TIME_ZONE);
  const params = [];
  let scoreJoin = 'LEFT JOIN (SELECT userId, xpTotal AS xp FROM gamification_profiles) score ON score.userId=u.id';
  let scoreSelect = 'COALESCE(score.xp,0)';
  let membership = '';
  let cohortName = null;
  if (period === 'weekly') {
    scoreJoin = 'LEFT JOIN (SELECT userId,SUM(xp) AS xp FROM xp_ledger WHERE weekStart=? GROUP BY userId) score ON score.userId=u.id';
    params.push(week);
    scoreSelect = 'COALESCE(score.xp,0)';
  } else if (period === 'subject') {
    scoreJoin = 'LEFT JOIN (SELECT userId,SUM(xp) AS xp FROM xp_ledger WHERE subjectName=? GROUP BY userId) score ON score.userId=u.id';
    params.push(subject);
    scoreSelect = 'COALESCE(score.xp,0)';
  } else if (period === 'class') {
    const assignmentId = String(options.assignmentId || '');
    const assignment = (await db.prepare(`SELECT ta.id,ta.title FROM teacher_assignments ta JOIN assignment_submissions mine ON mine.assignmentId=ta.id
      WHERE ta.id=? AND mine.studentId=?`).get(assignmentId, userId));
    if (!assignment) {
      const error = new Error('Choose a class or assignment cohort you have joined.'); error.status = 400; throw error;
    }
    membership = 'AND EXISTS (SELECT 1 FROM assignment_submissions cohort WHERE cohort.assignmentId=? AND cohort.studentId=u.id)';
    params.push(assignment.id);
    cohortName = assignment.title;
  }
  const subjectFilter = period === 'subject' ? 'AND COALESCE(score.xp,0)>0' : '';
  const base = `
    WITH scores AS (
      SELECT u.id AS userId, u.createdAt, g.publicName, g.avatar, g.xpTotal, g.currentStreak,
        ${scoreSelect} AS xp,
        (SELECT COUNT(*) FROM (
          SELECT o.bookId FROM user_objectives o WHERE o.userId=u.id GROUP BY o.bookId
          HAVING COUNT(*) >= COALESCE(json_array_length((SELECT json_extract(sb.eduJson,'$.objectives') FROM simulation_books sb WHERE sb.id=o.bookId)),0)
        )) AS chaptersCompleted
      FROM users u JOIN gamification_profiles g ON g.userId=u.id ${scoreJoin}
      WHERE u.role='STUDENT' AND g.leaderboardOptIn=1 ${membership} ${subjectFilter}
    ), ranked AS (
      SELECT *, ROW_NUMBER() OVER (ORDER BY xp DESC, createdAt ASC, userId ASC) AS position FROM scores
    )`;
  const where = search ? `WHERE LOWER(COALESCE(publicName,'')) LIKE ?` : '';
  // The public-name filter is applied to the displayed list only; current rank remains global.
  const listParams = [...params];
  if (search) listParams.push(`%${search.toLowerCase()}%`);
  const rows = (await db.prepare(`${base} SELECT * FROM ranked ${where} ORDER BY position LIMIT ? OFFSET ?`).all(...listParams, limit, offset));
  const countRows = (await db.prepare(`${base} SELECT COUNT(*) AS count FROM ranked ${where}`).get(...listParams));
  const current = (await db.prepare(`${base} SELECT * FROM ranked WHERE userId=?`).get(...params, userId));
  let xpToNext = null;
  if (current) {
    const previous = (await db.prepare(`${base} SELECT xp FROM ranked WHERE position<? ORDER BY position DESC LIMIT 1`).get(...params, current.position));
    if (previous) xpToNext = Math.max(0, previous.xp - current.xp + 1);
  }
  return {
    period, weekStart: period === 'weekly' ? week : null, timezone: WEEK_TIME_ZONE,
    subject: period === 'subject' ? subject : null, cohortName,
    page, limit, total: countRows.count,
    entries: rows.map(publicEntry),
    currentEntry: current ? publicEntry(current) : null,
    xpToNextPosition: xpToNext
  };
}

async function weeklyHistory(db, userId, weeks = 8) {
  const profile = (await ensureProfile(db, userId));
  const currentWeek = weekStart(new Date(), WEEK_TIME_ZONE);
  const rows = (await db.prepare(`SELECT weekStart, SUM(xp) AS xp FROM xp_ledger WHERE userId=? AND weekStart<? GROUP BY weekStart ORDER BY weekStart DESC LIMIT ?`)
    .all(userId, currentWeek, Math.max(1, Math.min(26, Number(weeks) || 8))));
  return rows.map(row => ({ weekStart: row.weekStart, xp: row.xp, displayName: profile.publicName || 'You' }));
}

async function setPreferences(db, userId, body) {
  const user = (await db.prepare('SELECT name FROM users WHERE id=?').get(userId));
  const publicName = String(body?.publicName ?? '').trim().slice(0, 32);
  const allowedAvatars = new Set(['🚀', '🧪', '🧠', '🔭', '⚡', '🌱', '📐', '🧬', '🌟', '🛰️']);
  const avatar = allowedAvatars.has(body?.avatar) ? body.avatar : null;
  const timezone = validTimeZone(body?.timezone);
  const optIn = body?.leaderboardOptIn == null ? null : (body.leaderboardOptIn ? 1 : 0);
  const notificationsEnabled = body?.notificationsEnabled == null ? null : (body.notificationsEnabled ? 1 : 0);
  if (publicName && publicName.length < 2) {
    const error = new Error('Display name must contain at least 2 characters.'); error.status = 400; throw error;
  }
  return transaction(db, async () => {
    (await ensureProfile(db, userId, user?.name));
    const profile = (await db.prepare('SELECT * FROM gamification_profiles WHERE userId=?').get(userId));
    (await db.prepare(`UPDATE gamification_profiles SET publicName=?,avatar=?,timezone=?,leaderboardOptIn=?,notificationsEnabled=?,updatedAt=? WHERE userId=?`)
      .run(publicName || profile.publicName || user?.name || 'Student', avatar || profile.avatar, timezone,
        optIn == null ? profile.leaderboardOptIn : optIn,
        notificationsEnabled == null ? profile.notificationsEnabled : notificationsEnabled,
        new Date().toISOString(), userId));
    if (optIn === 0) (await db.prepare('DELETE FROM weekly_competition_results WHERE userId=?').run(userId));
    return (await db.prepare('SELECT publicName,avatar,timezone,leaderboardOptIn,notificationsEnabled FROM gamification_profiles WHERE userId=?').get(userId));
  });
}

module.exports = {
  ACHIEVEMENTS, REWARDS, LEVELS, WEEK_TIME_ZONE,
  bootstrap, ensureProfile, transaction, grantXp, recordActivity, refreshAchievements,
  completeObjective, completeQuiz, completeExperiment, buildDashboard, leaderboard, weeklyHistory,
  levelForXp, localDate, weekStart, setPreferences, uid
};

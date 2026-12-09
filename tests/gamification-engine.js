const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const dbPath = path.join(os.tmpdir(), `nova-gamification-${process.pid}-${Date.now()}.db`);
process.env.SQLITE_PATH = dbPath;

const catalog = require('../js/data/index.js');
const gamification = require('../server/gamification');
const { getDb } = require('../server/db');

function insertUser(db, id, name, email, role = 'STUDENT') {
  db.prepare(`INSERT INTO users (id,name,email,passwordHash,role,academicLevel,streakDays,lastActiveDate,createdAt)
    VALUES (?,?,?,?,?,'Undergraduate',0,NULL,?)`).run(id, name, email, 'test-hash', role, new Date().toISOString());
  return gamification.ensureProfile(db, id, name);
}

try {
  const db = getDb();
  const studentId = 'test-student';
  const initialProfile = insertUser(db, studentId, 'Student Example', 'student@example.test');
  assert.strictEqual(initialProfile.leaderboardOptIn, 0, 'Public rankings require explicit opt-in');
  assert.notStrictEqual(initialProfile.publicName, 'Student Example', 'Default leaderboard profile must use a pseudonym');
  const book = catalog.getById('phy-01');

  assert.strictEqual(gamification.buildDashboard(db, studentId).profile.xpTotal, 0, 'Dashboard reads must not create XP');
  assert.strictEqual(gamification.buildDashboard(db, studentId).profile.currentStreak, 0, 'Passive dashboard reads must not start streaks');

  const experiment = gamification.completeExperiment(db, studentId, book, {
    inputs: { speed: 25, angle: 40 }, metrics: [{ label: 'Range', value: '60.4 m' }], challengePassed: true
  });
  assert(experiment.rewards.some(reward => reward.xp === 30), 'First valid experiment receives one-time XP');
  const quizAnswers = book.quiz.map(question => question.correctIndex);
  assert.throws(() => gamification.completeQuiz(db, studentId, book, quizAnswers.slice(0, -1)), /Answer every quiz question/,
    'Incomplete quiz must not be accepted');
  const quiz = gamification.completeQuiz(db, studentId, book, quizAnswers);
  assert.strictEqual(quiz.score, book.quiz.length, 'Quiz score must be derived from the answer key');
  assert(quiz.rewards.some(reward => reward.xp === 20), 'First quiz receives one-time XP');

  const first = gamification.completeObjective(db, studentId, book, 0);
  assert(first.rewards.some(reward => reward.xp === 25), 'Objective receives one-time XP');
  assert(first.rewards.some(reward => reward.reason === 'Daily learning goal completed'), 'Third unique activity completes the daily goal');
  const xpAfterFirst = gamification.buildDashboard(db, studentId).profile.xpTotal;
  assert.strictEqual(gamification.completeObjective(db, studentId, book, 0).alreadyCompleted, true);
  assert.strictEqual(gamification.buildDashboard(db, studentId).profile.xpTotal, xpAfterFirst, 'Duplicate objective cannot farm XP');

  for (let index = 1; index < book.edu.objectives.length; index++) gamification.completeObjective(db, studentId, book, index);
  const completed = gamification.buildDashboard(db, studentId);
  assert.strictEqual(completed.stats.booksCompleted, 1, 'Completing all book objectives marks that book complete');
  assert(completed.achievements.some(item => item.code === 'first-chapter' && item.unlocked));
  assert.strictEqual(completed.dailyGoal.completed, true);
  assert(completed.profile.currentStreak >= 1);

  const xpBeforeReplay = completed.profile.xpTotal;
  gamification.completeQuiz(db, studentId, book, quizAnswers);
  gamification.completeExperiment(db, studentId, book, {
    inputs: { speed: 30, angle: 45 }, metrics: [{ label: 'Range', value: '91.7 m' }]
  });
  assert.strictEqual(gamification.buildDashboard(db, studentId).profile.xpTotal, xpBeforeReplay,
    'Repeated perfect quiz and experiment snapshots cannot repeat one-time XP');

  gamification.setPreferences(db, studentId, {
    publicName: 'NOVA Learner', avatar: '🧠', timezone: 'Asia/Kolkata', leaderboardOptIn: true
  });
  assert.strictEqual(gamification.leaderboard(db, studentId, { period: 'weekly', search: 'NOVA' }).entries[0].displayName, 'NOVA Learner');
  assert.strictEqual(gamification.leaderboard(db, studentId, { period: 'all-time' }).currentEntry.userId, studentId);
  assert(gamification.leaderboard(db, studentId, { period: 'subject', subject: 'Physics' }).entries[0].xp > 0);

  insertUser(db, 'test-teacher', 'Teacher Example', 'teacher@example.test', 'TEACHER');
  db.prepare(`INSERT INTO teacher_assignments (id,teacherId,joinCode,bookId,title,instructions,createdAt)
    VALUES ('test-assignment','test-teacher','TEST123','cs-01','Test cohort','A real assignment cohort',?)`).run(new Date().toISOString());
  db.prepare(`INSERT INTO assignment_submissions (id,assignmentId,studentId,status,updatedAt)
    VALUES ('test-membership','test-assignment',?,'JOINED',?)`).run(studentId, new Date().toISOString());
  const classRank = gamification.leaderboard(db, studentId, { period: 'class', assignmentId: 'test-assignment' });
  assert.strictEqual(classRank.entries.length, 1, 'Class ranking uses actual assignment membership');
  assert(!Object.prototype.hasOwnProperty.call(classRank.entries[0], 'email'), 'Public rankings do not expose email');

  db.close();
  console.log('Gamification engine checks passed: migration, deduplicated XP, quiz validation, streaks, achievements, privacy and real cohort rankings.');
} finally {
  for (const suffix of ['', '-wal', '-shm']) {
    try { fs.unlinkSync(`${dbPath}${suffix}`); } catch {}
  }
}

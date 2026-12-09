// PostgreSQL Prisma seed script when DATABASE_URL is configured
require('dotenv').config();
const catalog = require('../js/data/index.js');

async function seedPostgres() {
  if (!process.env.DATABASE_URL) {
    // Initialize Turso when configured, otherwise local SQLite, for zero-config development.
    const { getDb } = require('../server/db.js');
    const conn = getDb();
    const count = (await conn.prepare('SELECT COUNT(*) AS cnt FROM simulation_books').get()).cnt;
    const backend = process.env.TURSO_DATABASE_URL ? 'Turso' : 'local SQLite';
    console.log(`Initialized ${backend} DB with ${count} simulation books across ${catalog.SUBJECTS.length} subjects.`);
    return;
  }

  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    const subjMap = {};
    for (let i = 0; i < catalog.SUBJECTS.length; i++) {
      const s = catalog.SUBJECTS[i];
      const row = await prisma.subject.upsert({
        where: { slug: s.slug },
        update: { name: s.name, orderIndex: i + 1, description: s.description, accentColor: s.color },
        create: { slug: s.slug, name: s.name, orderIndex: i + 1, description: s.description, accentColor: s.color }
      });
      subjMap[s.slug] = row.id;
    }

    for (let i = 0; i < catalog.ALL_BOOKS.length; i++) {
      const b = catalog.ALL_BOOKS[i];
      const subjectId = subjMap[b.subjectSlug];
      const topicRow = await prisma.topic.upsert({
        where: { slug: b.simId },
        update: { title: b.title, code: b.code, difficulty: b.difficulty, academicLevel: b.academicLevel, orderIndex: (i % 16) + 1 },
        create: { subjectId, slug: b.simId, code: b.code, title: b.title, orderIndex: (i % 16) + 1, difficulty: b.difficulty, academicLevel: b.academicLevel }
      });

      await prisma.simulationBook.upsert({
        where: { id: b.id },
        update: {
          title: b.title, subtitle: b.topicName, subjectName: b.subjectName, topicName: b.topicName,
          shortDescription: b.shortDescription, academicLevel: b.academicLevel, difficulty: b.difficulty,
          durationMinutes: b.durationMinutes, simulationType: b.simulationType,
          coverColor: b.cover, spineColor: b.spine, endpaperColor: b.endpaper,
          learningLevel: b.learningLevel, modulesCount: b.modulesCount, keywordsJson: JSON.stringify(b.keywords || [])
        },
        create: {
          id: b.id, simId: b.simId, subjectId, topicId: topicRow.id,
          title: b.title, subtitle: b.topicName, subjectName: b.subjectName, topicName: b.topicName,
          shortDescription: b.shortDescription, academicLevel: b.academicLevel, difficulty: b.difficulty,
          durationMinutes: b.durationMinutes, simulationType: b.simulationType,
          coverColor: b.cover, spineColor: b.spine, endpaperColor: b.endpaper,
          learningLevel: b.learningLevel, modulesCount: b.modulesCount, year: b.year || 2026,
          keywordsJson: JSON.stringify(b.keywords || [])
        }
      });

      const e = b.edu || {};
      await prisma.learningContent.upsert({
        where: { bookId: b.id },
        update: {
          introduction: e.intro || '', conceptExplanation: e.concept || '',
          formulaOrAlgorithm: e.formula || '', units: e.units || ''
        },
        create: {
          bookId: b.id, introduction: e.intro || '', conceptExplanation: e.concept || '',
          definitionsJson: JSON.stringify(e.definitions || []), formulaOrAlgorithm: e.formula || '',
          variablesJson: JSON.stringify(e.variables || []), units: e.units || '',
          workedExampleJson: JSON.stringify(e.workedExample || {}),
          realWorldAppsJson: JSON.stringify(e.realWorld || []),
          commonMistakesJson: JSON.stringify(e.mistakes || []),
          objectivesJson: JSON.stringify(e.objectives || []),
          guidedExperimentJson: JSON.stringify(e.guidedExperiment || {}),
          levelsJson: JSON.stringify(e.levels || {})
        }
      });

      const qs = b.quiz || [];
      for (let qi = 0; qi < qs.length; qi++) {
        const q = qs[qi];
        await prisma.quizQuestion.upsert({
          where: { bookId_orderIndex: { bookId: b.id, orderIndex: qi } },
          update: { prompt: q.prompt, optionsJson: JSON.stringify(q.options || []), correctIndex: q.correctIndex, explanation: q.explanation || '' },
          create: {
            bookId: b.id, orderIndex: qi, questionType: q.type || 'conceptual', prompt: q.prompt,
            optionsJson: JSON.stringify(q.options || []), correctIndex: q.correctIndex,
            explanation: q.explanation || '', wrongExplanationsJson: JSON.stringify(q.wrongExplanations || []),
            difficulty: b.difficulty
          }
        });
      }
    }
    console.log(`Seeded PostgreSQL via Prisma with ${catalog.ALL_BOOKS.length} simulation books.`);
  } finally {
    await prisma.$disconnect();
  }
}

seedPostgres().catch(err => {
  console.error(err);
  process.exit(1);
});

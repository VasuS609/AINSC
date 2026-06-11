import '../config/env.js';
import { prisma } from '../lib/prisma.js';

const QUIZ_CATALOG = [
  {
    slug: 'naval-orientation',
    title: 'Naval Orientation',
    description: 'Core service knowledge and rank basics',
  },
  {
    slug: 'communication',
    title: 'Communication',
    description: 'Signals, procedures, and message flow',
  },
  {
    slug: 'seamanship',
    title: 'Seamanship',
    description: 'Ship handling, safety, and deck practice',
  },
  {
    slug: 'swimming',
    title: 'Swimming',
    description: 'Water confidence, safety, and technique',
  },
] as const;

async function main() {
  for (const quiz of QUIZ_CATALOG) {
    await prisma.quiz.upsert({
      where: { slug: quiz.slug },
      update: {
        title: quiz.title,
        description: quiz.description,
        isPublished: true,
        isArchived: false,
      },
      create: {
        title: quiz.title,
        description: quiz.description,
        slug: quiz.slug,
        isPublished: true,
        isArchived: false,
        passingScore: 60,
      },
    });
  }

  console.log(`Seeded ${QUIZ_CATALOG.length} quiz catalog entries`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
import 'dotenv/config';
import { prisma } from '../lib/prisma.js';

async function main() {
  console.log('⚠️  Clearing all data from Supabase...');

  try {
    // Delete in cascade order to respect foreign keys
    await prisma.attemptAnswer.deleteMany({});
    console.log('✓ Deleted all attempt answers');

    await prisma.quizAttempt.deleteMany({});
    console.log('✓ Deleted all quiz attempts');

    await prisma.quizQuestion.deleteMany({});
    console.log('✓ Deleted all quiz questions');

    await prisma.explanation.deleteMany({});
    console.log('✓ Deleted all explanations');

    await prisma.option.deleteMany({});
    console.log('✓ Deleted all options');

    await prisma.question.deleteMany({});
    console.log('✓ Deleted all questions');

    await prisma.quiz.deleteMany({});
    console.log('✓ Deleted all quizzes');

    await prisma.user.deleteMany({});
    console.log('✓ Deleted all users');

    console.log('\n✅ All data cleared successfully! Schema is intact.');
    console.log('You can now import new data via CSV scripts.');
  } catch (error) {
    console.error('❌ Error clearing data:', error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();

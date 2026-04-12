import { prisma } from "../../config/db.js";

export const quizRepo = {
  // Fetch options for all submitted questionIds so we can score
  async getOptionsByIds(optionIds: number[]) {
    return prisma.option.findMany({
      where: { id: { in: optionIds } },
      select: {
        id: true,
        isCorrect: true,
        questionId: true,
        tags: true,
      },
    });
  },

  // Save the full attempt and all answers in one transaction
  async saveAttempt(data: {
    userId?: string;
    score: number;
    weakArea?: string;
    answers: { questionId: number; optionId: number }[];
  }) {
    return prisma.quizAttempt.create({
      data: {
        userId: data.userId,
        score: data.score,
        weakArea: data.weakArea,
        submittedAt: new Date(),
        answers: {
          create: data.answers,
        },
      },
      include: { answers: true },
    });
  },
};
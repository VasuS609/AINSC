import { prisma } from "../../lib/prisma.js";

export const quizRepo = {
  async findPublishedCatalog() {
    return prisma.quiz.findMany({
      where: { isPublished: true, isArchived: false },
    })
  },

  async findQuizWithRandomizedQuestions(slug: string) {
    const quiz = await prisma.quiz.findUnique({
      where: { slug },
      include: {
        questions: {
          include: {
            question: {
              include: {
                options: true,
                explanation: true,
              }
            }
          }
        }
      }
    })

    if (!quiz) return null

    // Shuffle questions
    const shuffledQuestions = quiz.questions
      .sort(() => Math.random() - 0.5)
      .map((qq, index) => ({
        ...qq,
        order: index, // reassign order after shuffle
        question: {
          ...qq.question,
          // Shuffle options for each question
          options: qq.question.options.sort(() => Math.random() - 0.5)
        }
      }))

    return { ...quiz, questions: shuffledQuestions }
  }
}
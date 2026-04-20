import { prisma } from "../../lib/prisma.js";
export const quizRepo = {
    async findPublishedCatalog() {
        return prisma.quiz.findMany({
            where: {
                isPublished: true,
                isArchived: false,
            },
            orderBy: { title: "asc" },
            select: {
                id: true,
                title: true,
                slug: true,
                description: true,
                _count: {
                    select: {
                        questions: true,
                    },
                },
            },
        });
    },
    async findQuizBySlug(slug) {
        return prisma.quiz.findUnique({
            where: { slug },
            include: {
                questions: {
                    include: {
                        question: {
                            include: {
                                options: true,
                                explanation: true,
                            },
                        },
                    },
                },
            },
        });
    },
    // Fetch options for all submitted questionIds so we can score
    async getOptionsByIds(optionIds) {
        return prisma.option.findMany({
            where: { id: { in: optionIds } },
            select: {
                id: true,
                isCorrect: true,
                questionId: true,
            },
        });
    },
    // Save the full attempt and all answers in one transaction
    async saveAttempt(data) {
        const createData = {
            score: data.score,
            submittedAt: new Date(),
            answers: {
                create: data.answers.map((a) => ({
                    questionId: a.questionId,
                    optionId: a.optionId,
                })),
            },
        };
        if (data.userId) {
            createData.userId = data.userId;
        }
        return prisma.quizAttempt.create({
            data: createData,
            include: { answers: true },
        });
    },
};
//# sourceMappingURL=quiz.repo.js.map
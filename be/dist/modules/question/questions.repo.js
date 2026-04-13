import { prisma } from "../../lib/prisma.js";
export const questionRepo = {
    async findAll(filters = {}) {
        const where = {
            ...(filters.topic ? { category: filters.topic } : {}),
            ...(filters.difficulty ? { difficulty: filters.difficulty } : {}),
        };
        const query = {
            where,
            ...(typeof filters.count === "number" ? { take: filters.count } : {}),
            orderBy: { createdAt: "desc" },
            include: {
                options: {
                    orderBy: { order: "asc" }
                }
            }
        };
        return prisma.question.findMany(query);
    },
    async findById(id) {
        return prisma.question.findUnique({
            where: { id },
            include: {
                options: {
                    orderBy: { order: "asc" }
                }
            },
        });
    },
    async create(input) {
        const data = {
            text: input.text,
            ...(input.category ? { category: input.category } : {}),
            ...(input.difficulty ? { difficulty: input.difficulty } : {}),
            options: {
                create: input.options.map(o => ({
                    text: o.text,
                    order: o.order,
                    isCorrect: o.isCorrect,
                    emoji: o.emoji ?? null,
                })),
            },
        };
        return prisma.question.create({
            data,
        });
    },
};
//# sourceMappingURL=questions.repo.js.map
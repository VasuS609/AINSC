import { prisma } from "../../lib/prisma.js";
export const questionRepo = {
    async findAll() {
        return prisma.question.findMany({
            include: {
                options: {
                    orderBy: { order: "asc" }
                }
            }
        });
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
        return prisma.question.create({
            data: {
                text: input.text,
                order: input.order,
                options: {
                    create: input.options.map(o => ({
                        text: o.text,
                        order: o.order,
                        isCorrect: o.isCorrect,
                        tags: o.tags,
                    })),
                },
            },
        });
    },
};
//# sourceMappingURL=questions.repo.js.map
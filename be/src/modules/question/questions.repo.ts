import { prisma } from "../../lib/prisma.js";
import type { CreateQuestionInput } from "./questions.schema.js";

interface FindAllFilters {
  topic?: string;
  count?: number;
  difficulty?: "EASY" | "MEDIUM" | "HARD";
}

export const questionRepo = {
  async findAll(filters: FindAllFilters = {}) {
    const where = {
      ...(filters.topic ? { category: filters.topic } : {}),
      ...(filters.difficulty ? { difficulty: filters.difficulty } : {}),
    };

    return prisma.question.findMany({
      where,
      take: filters.count,
      orderBy: { createdAt: "desc" },
      include: {
        options: {
          orderBy: { order: "asc" }
        }
      }
    });
  },

  async findById(id: string) {
    return prisma.question.findUnique({
      where: { id },
      include: {
        options: {
          orderBy: { order: "asc" }
        }
      },
    });
  },

  async create(input: CreateQuestionInput) {
    return prisma.question.create({
      data: {
        text: input.text,
        category: input.category,
        difficulty: input.difficulty,
        options: {
          create: input.options.map(o => ({
            text: o.text,
            order: o.order,
            isCorrect: o.isCorrect,
            emoji: o.emoji,
          })),
        },
      },
    });
  },
};
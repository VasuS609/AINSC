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

    const query = {
      where,
      ...(typeof filters.count === "number" ? { take: filters.count } : {}),
      orderBy: { createdAt: "desc" as const },
      include: {
        options: {
          orderBy: { order: "asc" as const }
        }
      }
    };

    return prisma.question.findMany(query);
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
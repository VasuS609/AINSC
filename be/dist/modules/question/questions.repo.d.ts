import type { CreateQuestionInput } from "./questions.schema.js";
interface FindAllFilters {
    topic?: string;
    count?: number;
    difficulty?: "EASY" | "MEDIUM" | "HARD";
}
export declare const questionRepo: {
    findAll(filters?: FindAllFilters): Promise<({
        options: {
            text: string;
            emoji: string | null;
            order: number;
            isCorrect: boolean;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            questionId: string;
        }[];
    } & {
        type: import("@prisma/client").$Enums.QuestionType;
        text: string;
        category: string | null;
        difficulty: import("@prisma/client").$Enums.Difficulty;
        id: string;
        points: number;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    findById(id: string): Promise<({
        options: {
            text: string;
            emoji: string | null;
            order: number;
            isCorrect: boolean;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            questionId: string;
        }[];
    } & {
        type: import("@prisma/client").$Enums.QuestionType;
        text: string;
        category: string | null;
        difficulty: import("@prisma/client").$Enums.Difficulty;
        id: string;
        points: number;
        createdAt: Date;
        updatedAt: Date;
    }) | null>;
    create(input: CreateQuestionInput): Promise<{
        type: import("@prisma/client").$Enums.QuestionType;
        text: string;
        category: string | null;
        difficulty: import("@prisma/client").$Enums.Difficulty;
        id: string;
        points: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
};
export {};
//# sourceMappingURL=questions.repo.d.ts.map
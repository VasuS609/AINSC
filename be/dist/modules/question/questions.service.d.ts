import type { CreateQuestionInput } from "./questions.schema.js";
interface GetAllFilters {
    topic?: string;
    count?: number;
    difficulty?: "EASY" | "MEDIUM" | "HARD";
}
export declare const questionService: {
    getAll(filters?: GetAllFilters): Promise<({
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
    getById(id: string): Promise<{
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
    }>;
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
//# sourceMappingURL=questions.service.d.ts.map
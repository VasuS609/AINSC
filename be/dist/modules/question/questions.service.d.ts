import type { CreateQuestionInput } from "./questions.schema.js";
export declare const questionService: {
    getAll(): Promise<({
        options: {
            text: string;
            order: number;
            emoji: string | null;
            isCorrect: boolean;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            questionId: string;
        }[];
    } & {
        type: import("@prisma/client").$Enums.QuestionType;
        text: string;
        id: string;
        difficulty: import("@prisma/client").$Enums.Difficulty;
        category: string | null;
        points: number;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    getById(id: string): Promise<{
        options: {
            text: string;
            order: number;
            emoji: string | null;
            isCorrect: boolean;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            questionId: string;
        }[];
    } & {
        type: import("@prisma/client").$Enums.QuestionType;
        text: string;
        id: string;
        difficulty: import("@prisma/client").$Enums.Difficulty;
        category: string | null;
        points: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(input: CreateQuestionInput): Promise<{
        type: import("@prisma/client").$Enums.QuestionType;
        text: string;
        id: string;
        difficulty: import("@prisma/client").$Enums.Difficulty;
        category: string | null;
        points: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
};
//# sourceMappingURL=questions.service.d.ts.map
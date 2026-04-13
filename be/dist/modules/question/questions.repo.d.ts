import type { CreateQuestionInput } from "./questions.schema.js";
export declare const questionRepo: {
    findAll(): Promise<({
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
    findById(id: string): Promise<({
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
    }) | null>;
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
//# sourceMappingURL=questions.repo.d.ts.map
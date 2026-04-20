import type { SubmitQuizInput } from "./quiz.schema.js";
export declare const quizService: {
    getCatalog(): Promise<{
        id: string;
        title: string;
        slug: string;
        description: string | null;
        questionCount: number;
    }[]>;
    submit(input: SubmitQuizInput, userId?: string): Promise<{
        attemptId: string;
        score: number;
        total: number;
    }>;
    getQuiz(slug: string): Promise<{
        questions: {
            order: number;
            question: {
                options: {
                    order: number;
                    text: string;
                    emoji: string | null;
                    isCorrect: boolean;
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    questionId: string;
                }[];
                explanation: {
                    text: string;
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    questionId: string;
                } | null;
                type: import("@prisma/client").$Enums.QuestionType;
                text: string;
                category: string | null;
                difficulty: import("@prisma/client").$Enums.Difficulty;
                id: string;
                points: number;
                createdAt: Date;
                updatedAt: Date;
            };
            id: string;
            questionId: string;
            quizId: string;
        }[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        slug: string;
        isPublished: boolean;
        isArchived: boolean;
        timeLimitSeconds: number | null;
        passingScore: number;
        creatorId: string | null;
    }>;
};
//# sourceMappingURL=quiz.service.d.ts.map
export declare const quizRepo: {
    findPublishedCatalog(): Promise<{
        id: string;
        _count: {
            questions: number;
        };
        title: string;
        description: string | null;
        slug: string;
    }[]>;
    getOptionsByIds(optionIds: string[]): Promise<{
        isCorrect: boolean;
        id: string;
        questionId: string;
    }[]>;
    saveAttempt(data: {
        userId?: string;
        score: number;
        weakArea?: string;
        answers: {
            questionId: string;
            optionId: string;
        }[];
    }): Promise<{
        answers: {
            isCorrect: boolean | null;
            id: string;
            createdAt: Date;
            questionId: string;
            optionId: string | null;
            attemptId: string;
            pointsAwarded: number;
        }[];
    } & {
        id: string;
        score: number;
        maxScore: number;
        status: import("@prisma/client").$Enums.AttemptStatus;
        startedAt: Date;
        submittedAt: Date | null;
        ipAddress: string | null;
        userAgent: string | null;
        userId: string | null;
        quizId: string;
    }>;
};
//# sourceMappingURL=quiz.repo.d.ts.map
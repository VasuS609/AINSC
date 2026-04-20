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
    findQuizBySlug(slug: string): Promise<({
        questions: ({
            question: {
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
                explanation: {
                    text: string;
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    questionId: string;
                } | null;
            } & {
                type: import("@prisma/client").$Enums.QuestionType;
                text: string;
                category: string | null;
                difficulty: import("@prisma/client").$Enums.Difficulty;
                id: string;
                points: number;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            order: number;
            id: string;
            questionId: string;
            quizId: string;
        })[];
    } & {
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
    }) | null>;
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
            pointsAwarded: number;
            attemptId: string;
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
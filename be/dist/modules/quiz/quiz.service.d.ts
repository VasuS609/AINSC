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
};
//# sourceMappingURL=quiz.service.d.ts.map
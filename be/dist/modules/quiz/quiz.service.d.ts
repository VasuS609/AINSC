import type { SubmitQuizInput } from "./quiz.schema.js";
export declare const quizService: {
    submit(input: SubmitQuizInput, userId?: string): Promise<{
        attemptId: string;
        score: number;
        total: number;
    }>;
};
//# sourceMappingURL=quiz.service.d.ts.map
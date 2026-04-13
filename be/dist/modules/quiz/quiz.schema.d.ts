import { z } from "zod";
export declare const createQuizSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    slug: z.ZodString;
    passingScore: z.ZodDefault<z.ZodNumber>;
    timeLimitSeconds: z.ZodOptional<z.ZodNumber>;
    questions: z.ZodArray<z.ZodObject<{
        questionId: z.ZodString;
        order: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const updateQuizSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    slug: z.ZodOptional<z.ZodString>;
    passingScore: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    timeLimitSeconds: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    questions: z.ZodOptional<z.ZodArray<z.ZodObject<{
        questionId: z.ZodString;
        order: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export declare const submitQuizSchema: z.ZodObject<{
    answers: z.ZodArray<z.ZodObject<{
        questionId: z.ZodString;
        optionId: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type CreateQuizInput = z.infer<typeof createQuizSchema>;
export type UpdateQuizInput = z.infer<typeof updateQuizSchema>;
export type SubmitQuizInput = z.infer<typeof submitQuizSchema>;
//# sourceMappingURL=quiz.schema.d.ts.map
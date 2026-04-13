import { z } from "zod";
export declare const createQuestionSchema: z.ZodObject<{
    text: z.ZodString;
    category: z.ZodOptional<z.ZodString>;
    difficulty: z.ZodOptional<z.ZodEnum<{
        EASY: "EASY";
        MEDIUM: "MEDIUM";
        HARD: "HARD";
    }>>;
    options: z.ZodArray<z.ZodObject<{
        text: z.ZodString;
        emoji: z.ZodOptional<z.ZodString>;
        order: z.ZodNumber;
        isCorrect: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type CreateQuestionInput = z.infer<typeof createQuestionSchema>;
//# sourceMappingURL=questions.schema.d.ts.map
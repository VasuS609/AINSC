import { z } from "zod";
export declare const createQuestionSchema: z.ZodObject<{
    text: z.ZodString;
    order: z.ZodNumber;
    options: z.ZodArray<z.ZodObject<{
        text: z.ZodString;
        emoji: z.ZodOptional<z.ZodString>;
        tags: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        order: z.ZodNumber;
        isCorrect: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type CreateQuestionInput = z.infer<typeof createQuestionSchema>;
//# sourceMappingURL=questions.schema.d.ts.map
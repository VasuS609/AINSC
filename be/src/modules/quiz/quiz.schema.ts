import { z } from "zod";

export const createQuizSchema = z.object({
  title: z.string().min(1, "Quiz title is required").max(255),
  description: z.string().optional(),
  slug: z.string().min(1, "Slug is required").max(255),
  passingScore: z.number().int().min(0).max(100).default(0),
  timeLimitSeconds: z.number().int().positive().optional(),
  questions: z
    .array(
      z.object({
        questionId: z.string().min(1),
        order: z.number().int().positive(),
      })
    )
    .min(1, "At least one question required"),
});

export const updateQuizSchema = createQuizSchema.partial();

export const submitQuizSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1),
        optionId: z.string().min(1),
      })
    )
    .min(1, "At least one answer required"),
});

export type CreateQuizInput = z.infer<typeof createQuizSchema>;
export type UpdateQuizInput = z.infer<typeof updateQuizSchema>;
export type SubmitQuizInput = z.infer<typeof submitQuizSchema>;
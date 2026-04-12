import { z } from "zod";

export const submitQuizSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.number().int().positive(),
        optionId: z.number().int().positive(),
      })
    )
    .min(1, "At least one answer required"),
});

export type SubmitQuizInput = z.infer;
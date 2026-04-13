import { z } from "zod";

export const createQuestionSchema = z.object({
  text: z.string().min(1, "Question text is required"),
  category: z.string().optional(),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).optional(),

  options: z.array(
    z.object({
      text: z.string().min(1),
      emoji: z.string().optional(),
      order: z.number().int().min(1),
      isCorrect: z.boolean().default(false),
    })
  )
  .min(2, "At least 2 options required"),
})
.refine(
  (data) => data.options.filter(o => o.isCorrect).length === 1,
  {
    message: "Exactly one correct option required",
    path: ["options"],
  }
);

export type CreateQuestionInput = z.infer<typeof createQuestionSchema>;
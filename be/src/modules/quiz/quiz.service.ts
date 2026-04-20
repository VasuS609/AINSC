import { quizRepo } from "./quiz.repo.js";
import type { SubmitQuizInput } from "./quiz.schema.js";

export const quizService = {
  async getCatalog() {
    const quizzes = await quizRepo.findPublishedCatalog();

    return quizzes.map((quiz) => ({
      id: quiz.slug,
      title: quiz.title,
      slug: quiz.slug,
      description: quiz.description,
      questionCount: quiz._count.questions,
    }));
  },

  async submit(input: SubmitQuizInput, userId?: string) {
    const optionIds = input.answers.map((a) => a.optionId);

    // Fetch what options actually are (correct/incorrect + tags)
    const options = await quizRepo.getOptionsByIds(optionIds);

    // Build a map for O(1) lookups: optionId → option data
    const optionMap = new Map(options.map((o) => [o.id, o]));

    let score = 0;

    for (const answer of input.answers) {
      const option = optionMap.get(answer.optionId);
      if (!option) continue;

      if (option.isCorrect) {
        score++;
      }
    }

    const attempt = await quizRepo.saveAttempt({
      ...(userId && { userId }),
      score,
      answers: input.answers,
    });

    return {
      attemptId: attempt.id,
      score,
      total: input.answers.length,
    };
  },


async getQuiz(slug: string) {
  const quiz = await quizRepo.findQuizBySlug(slug);
  if (!quiz) throw new Error("Quiz not found");

  const shuffledQuestions = quiz.questions
    .sort(() => Math.random() - 0.5)
    .map((qq) => ({
      ...qq,
      question: {
        ...qq.question,
        options: qq.question.options.sort(() => Math.random() - 0.5),
      },
    }));

  return { ...quiz, questions: shuffledQuestions };
}

};
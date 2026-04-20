import { quizRepo } from "./quiz.repo.js";
function shuffleArray(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        const current = shuffled[index];
        shuffled[index] = shuffled[swapIndex];
        shuffled[swapIndex] = current;
    }
    return shuffled;
}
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
    async submit(input, userId) {
        const optionIds = input.answers.map((a) => a.optionId);
        // Fetch what options actually are (correct/incorrect + tags)
        const options = await quizRepo.getOptionsByIds(optionIds);
        // Build a map for O(1) lookups: optionId → option data
        const optionMap = new Map(options.map((o) => [o.id, o]));
        let score = 0;
        for (const answer of input.answers) {
            const option = optionMap.get(answer.optionId);
            if (!option)
                continue;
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
    async getQuiz(slug) {
        const quiz = await quizRepo.findQuizBySlug(slug);
        if (!quiz)
            throw new Error("Quiz not found");
        const shuffledQuestions = shuffleArray(quiz.questions).map((quizQuestion, questionIndex) => {
            const shuffledOptions = shuffleArray(quizQuestion.question.options).map((option, optionIndex) => ({
                ...option,
                order: optionIndex + 1,
            }));
            return {
                ...quizQuestion,
                order: questionIndex + 1,
                question: {
                    ...quizQuestion.question,
                    options: shuffledOptions,
                },
            };
        });
        return { ...quiz, questions: shuffledQuestions };
    },
};
//# sourceMappingURL=quiz.service.js.map
import { quizRepo } from "./quiz.repo.js";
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
};
function getMostFrequent(arr) {
    if (!arr.length)
        return undefined;
    const freq = new Map();
    for (const item of arr)
        freq.set(item, (freq.get(item) ?? 0) + 1);
    const sorted = [...freq.entries()].sort((a, b) => b[1] - a[1]);
    return sorted[0]?.[0];
}
//# sourceMappingURL=quiz.service.js.map
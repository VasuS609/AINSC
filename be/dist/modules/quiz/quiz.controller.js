import { quizService } from "./quiz.service.js";
import { ok, fail } from "../../utils/server.js";
export const quizController = {
    async getCatalog(_req, res, next) {
        try {
            const quizzes = await quizService.getCatalog();
            return ok(res, quizzes);
        }
        catch (err) {
            return next(err);
        }
    },
    async submit(req, res, next) {
        try {
            const result = await quizService.submit(req.body);
            return ok(res, result, "Quiz submitted");
        }
        catch (err) {
            return next(err);
        }
    },
    async getQuiz(req, res, next) {
        try {
            const { slug } = req.params;
            if (!slug) {
                return fail(res, 400, "Slug is required");
            }
            const quiz = await quizService.getQuiz(slug);
            return ok(res, quiz);
        }
        catch (err) {
            if (err instanceof Error && err.message === "Quiz not found") {
                return fail(res, 404, err.message);
            }
            return next(err);
        }
    },
};
//# sourceMappingURL=quiz.controller.js.map
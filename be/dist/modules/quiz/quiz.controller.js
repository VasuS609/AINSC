import { quizService } from "./quiz.service.js";
import { ok } from "../../utils/server.js";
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
};
//# sourceMappingURL=quiz.controller.js.map
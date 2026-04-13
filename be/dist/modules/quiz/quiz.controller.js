import { quizService } from "./quiz.service.js";
import { ok } from "../../utils/server.js";
export const quizController = {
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
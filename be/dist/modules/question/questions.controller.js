import { questionService } from "./questions.service.js";
import { createQuestionSchema } from "./questions.schema.js";
import { ok, fail } from "../../utils/server.js";
export const questionController = {
    async getAll(req, res, next) {
        try {
            const questions = await questionService.getAll();
            return ok(res, questions);
        }
        catch (e) {
            return next(e);
        }
    },
    async getById(req, res, next) {
        try {
            let id = req.params.id;
            if (Array.isArray(id)) {
                id = id[0];
            }
            if (!id) {
                return fail(res, 400, "Invalid ID");
            }
            const question = await questionService.getById(id);
            if (!question) {
                return fail(res, 404, "Question not found");
            }
            return ok(res, question);
        }
        catch (e) {
            return next(e);
        }
    },
    async create(req, res, next) {
        try {
            const validated = createQuestionSchema.parse(req.body);
            const question = await questionService.create(validated);
            return ok(res, question, "Question created", 201);
        }
        catch (e) {
            return next(e);
        }
    }
};
//# sourceMappingURL=questions.controller.js.map
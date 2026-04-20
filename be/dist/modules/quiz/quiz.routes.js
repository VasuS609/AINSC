import { Router } from "express";
import { quizController } from "./quiz.controller.js";
import { validate } from "../../middleware/validate.js";
import { submitQuizSchema } from "./quiz.schema.js";
const router = Router();
router.get("/subjects", quizController.getCatalog);
router.post("/submit", validate(submitQuizSchema), quizController.submit);
router.get("/:slug", quizController.getQuiz);
export default router;
//# sourceMappingURL=quiz.routes.js.map
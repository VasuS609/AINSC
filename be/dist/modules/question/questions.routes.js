//validate before the controller 
import { Router } from "express";
import { questionController } from "./questions.controller.js";
import { validate } from "../../middleware/validate.js";
import { createQuestionSchema } from "./questions.schema.js";
const router = Router();
router.get("/", questionController.getAll);
router.get("/:id", questionController.getById);
router.post("/", validate(createQuestionSchema), questionController.create);
export default router;
//# sourceMappingURL=questions.routes.js.map
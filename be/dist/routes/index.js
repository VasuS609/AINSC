import { Router } from "express";
import healthRouter from "../modules/health/health.routes.js";
import questionRoutes from "../modules/question/questions.routes.js";
import quizRoutes from "../modules/quiz/quiz.routes.js";
const router = Router();
router.use("/health", healthRouter);
router.use("/questions", questionRoutes);
router.use("/quiz", quizRoutes);
export default router;
//# sourceMappingURL=index.js.map
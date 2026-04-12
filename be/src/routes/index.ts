import { Router } from 'express';
import questionRoutes from '../modules/question/questions.routes.js';
import quizRoutes from '../modules/quiz/quiz.routes.js';

const router = Router();

router.use('/questions', questionRoutes);
router.use('/quiz', quizRoutes);

export default router;
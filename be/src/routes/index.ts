import { Router } from 'express';
import questionRoutes from '../modules/question/questions.routes.js';

const router = Router();

router.use('/questions', questionRoutes);

export default router;
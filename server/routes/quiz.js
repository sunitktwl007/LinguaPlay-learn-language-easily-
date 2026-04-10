import express from 'express';
import * as quizController from '../controllers/quizController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

router.post('/submit', quizController.submitQuiz);
router.get('/history', quizController.getQuizHistory);
router.get('/stats/:languageId', quizController.getQuizStats);

export default router;

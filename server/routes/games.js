import express from 'express';
import * as gameController from '../controllers/gameController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

router.post('/score', gameController.saveGameScore);
router.get('/history', gameController.getGameHistory);
router.get('/stats/:languageId', gameController.getGameStats);

export default router;

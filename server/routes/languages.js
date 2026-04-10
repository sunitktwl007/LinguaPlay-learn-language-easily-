import express from 'express';import express from 'express';

















export default router;router.post('/lesson', languageController.createLesson);router.post('/', languageController.createLanguage);// Admin routes (no protection for demo)router.get('/lesson/:id', languageController.getLesson);router.get('/:languageId/lessons', languageController.getLessons);router.get('/:id', languageController.getLanguage);router.get('/', languageController.getLanguages);// Public routesconst router = express.Router();import { optionalAuth } from '../middleware/auth.js';import * as languageController from '../controllers/languageController.js';import * as userController from '../controllers/userController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);
router.get('/stats', userController.getStats);
router.post('/xp', userController.addXP);
router.post('/language/start', userController.startLanguage);

export default router;

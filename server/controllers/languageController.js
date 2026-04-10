import Language from '../models/Language.js';
import Lesson from '../models/Lesson.js';

// GET ALL LANGUAGES
export const getLanguages = async (req, res, next) => {
  try {
    const languages = await Language.find();

    res.json({
      languages,
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE LANGUAGE
export const getLanguage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const language = await Language.findById(id);

    if (!language) {
      return res.status(404).json({ error: 'Language not found' });
    }

    res.json({
      language,
    });
  } catch (error) {
    next(error);
  }
};

// GET LESSONS FOR LANGUAGE
export const getLessons = async (req, res, next) => {
  try {
    const { languageId } = req.params;

    const lessons = await Lesson.find({ languageId }).select('title description level order xpReward estimatedDuration');

    res.json({
      lessons,
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE LESSON
export const getLesson = async (req, res, next) => {
  try {
    const { id } = req.params;

    const lesson = await Lesson.findById(id);

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    res.json({
      lesson,
    });
  } catch (error) {
    next(error);
  }
};

// CREATE LANGUAGE (Admin only - for setup)
export const createLanguage = async (req, res, next) => {
  try {
    const { name, code, flag, description, difficulty } = req.body;

    const language = await Language.create({
      name,
      code,
      flag,
      description,
      difficulty,
    });

    res.status(201).json({
      message: 'Language created',
      language,
    });
  } catch (error) {
    next(error);
  }
};

// CREATE LESSON (Admin only)
export const createLesson = async (req, res, next) => {
  try {
    const { languageId, title, description, level, content, xpReward } = req.body;

    const lesson = await Lesson.create({
      languageId,
      title,
      description,
      level,
      content,
      xpReward,
    });

    res.status(201).json({
      message: 'Lesson created',
      lesson,
    });
  } catch (error) {
    next(error);
  }
};

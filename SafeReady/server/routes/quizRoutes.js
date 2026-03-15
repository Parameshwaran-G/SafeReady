const express = require('express');
const router = express.Router();
const {
  getQuestions,
  submitQuiz,
  addQuestion
} = require('../controllers/quizController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getQuestions).post(protect, addQuestion);
router.route('/submit').post(protect, submitQuiz);

module.exports = router;

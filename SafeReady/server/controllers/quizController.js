const QuizQuestion = require('../models/QuizQuestion');
const User = require('../models/User');

// @desc    Get all quiz questions
// @route   GET /api/quiz
// @access  Public
const getQuestions = async (req, res) => {
  try {
    // For simplicity, returning all questions.
    // In a real app, you might want to randomly select 10 questions.
    const questions = await QuizQuestion.find();
    res.status(200).json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit quiz answers and calculate score
// @route   POST /api/quiz/submit
// @access  Private
const submitQuiz = async (req, res) => {
  const { answers } = req.body; // Array of { questionId, selectedOptionIndex }

  if (!answers || !Array.isArray(answers)) {
    return res.status(400).json({ message: 'Invalid answers format' });
  }

  try {
    let score = 0;
    const questions = await QuizQuestion.find();

    // Calculate score
    answers.forEach(answer => {
      const question = questions.find(q => q._id.toString() === answer.questionId);
      if (question && question.correctAnswerIndex === answer.selectedOptionIndex) {
        score += 10; // 10 points per correct answer
      }
    });

    // Update user score if it's their highest
    const user = await User.findById(req.user.id);
    if (score > user.quizScore) {
      user.quizScore = score;
      await user.save();
    }

    res.status(200).json({
      score,
      totalPossible: questions.length * 10,
      message: 'Quiz submitted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a quiz question (Admin)
// @route   POST /api/quiz
// @access  Private/Admin
const addQuestion = async (req, res) => {
  try {
    const question = await QuizQuestion.create(req.body);
    res.status(201).json(question);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getQuestions,
  submitQuiz,
  addQuestion
};

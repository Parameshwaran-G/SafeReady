const mongoose = require('mongoose');

const quizQuestionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: true
  },
  options: [{
    type: String,
    required: true
  }],
  correctAnswerIndex: {
    type: Number, // Index of the correct option
    required: true
  },
  explanation: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('QuizQuestion', quizQuestionSchema);

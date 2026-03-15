const mongoose = require('mongoose');

const disasterSchema = new mongoose.Schema({
  name: {
    type: String, // Earthquake, Flood, etc.
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  warningSigns: [String],
  preparationSteps: [String],
  safetyTipsDuring: [String],
  safetyTipsAfter: [String],
  imageUrl: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Disaster', disasterSchema);

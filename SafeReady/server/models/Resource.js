const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  fileUrl: {
    type: String, // Link to PDF or downloadable resource
    required: true
  },
  category: {
    type: String // e.g., Guide, Checklist, Report
  }
}, { timestamps: true });

module.exports = mongoose.model('Resource', resourceSchema);

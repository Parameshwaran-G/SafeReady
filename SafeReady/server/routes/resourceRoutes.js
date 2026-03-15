const express = require('express');
const router = express.Router();
const {
  getResources,
  addResource
} = require('../controllers/resourceController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getResources).post(protect, addResource);

module.exports = router;

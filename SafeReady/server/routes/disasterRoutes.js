const express = require('express');
const router = express.Router();
const {
  getDisasters,
  getDisasterById,
  createDisaster,
  updateDisaster,
  deleteDisaster,
} = require('../controllers/disasterController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getDisasters).post(protect, createDisaster); // Admin protection simplified
router.route('/:id').get(getDisasterById).put(protect, updateDisaster).delete(protect, deleteDisaster);

module.exports = router;

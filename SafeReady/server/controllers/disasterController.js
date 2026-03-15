const Disaster = require('../models/Disaster');

// @desc    Get all disasters
// @route   GET /api/disasters
// @access  Public
const getDisasters = async (req, res) => {
  try {
    const disasters = await Disaster.find();
    res.status(200).json(disasters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single disaster
// @route   GET /api/disasters/:id
// @access  Public
const getDisasterById = async (req, res) => {
  try {
    const disaster = await Disaster.findById(req.params.id);

    if (disaster) {
      res.status(200).json(disaster);
    } else {
      res.status(404).json({ message: 'Disaster not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a disaster
// @route   POST /api/disasters
// @access  Private/Admin
const createDisaster = async (req, res) => {
  try {
    // In a real scenario, check if req.user.role === 'admin'
    // For now, we allow creation for simplicity during setup
    const disaster = await Disaster.create(req.body);
    res.status(201).json(disaster);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a disaster
// @route   PUT /api/disasters/:id
// @access  Private/Admin
const updateDisaster = async (req, res) => {
  try {
    const disaster = await Disaster.findById(req.params.id);

    if (!disaster) {
      return res.status(404).json({ message: 'Disaster not found' });
    }

    const updatedDisaster = await Disaster.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedDisaster);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a disaster
// @route   DELETE /api/disasters/:id
// @access  Private/Admin
const deleteDisaster = async (req, res) => {
  try {
    const disaster = await Disaster.findById(req.params.id);

    if (!disaster) {
      return res.status(404).json({ message: 'Disaster not found' });
    }

    await disaster.deleteOne();
    res.status(200).json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDisasters,
  getDisasterById,
  createDisaster,
  updateDisaster,
  deleteDisaster,
};

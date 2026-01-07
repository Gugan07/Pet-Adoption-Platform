const Adoption = require('../models/Adoption');
const Pet = require('../models/Pet');

// @desc    Submit adoption application
// @route   POST /api/adoptions
// @access  Private
exports.createAdoption = async (req, res) => {
  try {
    const { petId, message, phone, address, experience } = req.body;

    // Check if pet exists and is available
    const pet = await Pet.findById(petId);
    if (!pet) {
      return res.status(404).json({ message: 'Pet not found' });
    }

    if (pet.availability !== 'Available') {
      return res.status(400).json({ message: 'Pet is not available for adoption' });
    }

    // Check if user already applied for this pet
    const existingApplication = await Adoption.findOne({
      pet: petId,
      user: req.user._id,
      status: { $in: ['pending', 'approved'] }
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this pet' });
    }

    // Create adoption application
    const adoption = await Adoption.create({
      pet: petId,
      user: req.user._id,
      message,
      userDetails: { phone, address, experience }
    });

    // Update pet status to pending
    await Pet.findByIdAndUpdate(petId, { availability: 'Pending' });

    const populatedAdoption = await Adoption.findById(adoption._id)
      .populate('pet')
      .populate('user', 'name email');

    res.status(201).json(populatedAdoption);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get user's adoption applications
// @route   GET /api/adoptions/my-applications
// @access  Private
exports.getUserAdoptions = async (req, res) => {
  try {
    const adoptions = await Adoption.find({ user: req.user._id })
      .populate('pet')
      .sort({ createdAt: -1 });

    res.json(adoptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all applications for shelter's pets
// @route   GET /api/adoptions/shelter/applications
// @access  Private/Shelter
exports.getShelterAdoptions = async (req, res) => {
  try {
    // Get all pets belonging to this shelter
    const shelterPets = await Pet.find({ shelter: req.user._id });
    const petIds = shelterPets.map(pet => pet._id);

    // Get all adoptions for these pets
    const adoptions = await Adoption.find({ pet: { $in: petIds } })
      .populate('pet')
      .populate('user', 'name email phone address')
      .sort({ createdAt: -1 });

    res.json(adoptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update adoption status (approve/reject)
// @route   PUT /api/adoptions/:id
// @access  Private/Shelter
exports.updateAdoptionStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const adoption = await Adoption.findById(req.params.id).populate('pet');

    if (!adoption) {
      return res.status(404).json({ message: 'Adoption application not found' });
    }

    // Check if shelter owns the pet
    if (adoption.pet.shelter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    adoption.status = status;
    await adoption.save();

    // Update pet availability
    if (status === 'approved') {
      await Pet.findByIdAndUpdate(adoption.pet._id, { availability: 'Adopted' });
      
      // Reject all other pending applications for this pet
      await Adoption.updateMany(
        { pet: adoption.pet._id, _id: { $ne: adoption._id }, status: 'pending' },
        { status: 'rejected' }
      );
    } else if (status === 'rejected') {
      // Check if there are other pending applications
      const pendingCount = await Adoption.countDocuments({
        pet: adoption.pet._id,
        status: 'pending'
      });

      // If no pending applications, set pet back to available
      if (pendingCount === 0) {
        await Pet.findByIdAndUpdate(adoption.pet._id, { availability: 'Available' });
      }
    }

    const updatedAdoption = await Adoption.findById(adoption._id)
      .populate('pet')
      .populate('user', 'name email');

    res.json(updatedAdoption);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get single adoption
// @route   GET /api/adoptions/:id
// @access  Private
exports.getAdoptionById = async (req, res) => {
  try {
    const adoption = await Adoption.findById(req.params.id)
      .populate('pet')
      .populate('user', 'name email phone address');

    if (!adoption) {
      return res.status(404).json({ message: 'Adoption not found' });
    }

    res.json(adoption);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

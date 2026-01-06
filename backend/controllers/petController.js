const Pet = require('../models/Pet');

// @desc    Get all pets with search and filter
// @route   GET /api/pets
// @access  Public
exports.getPets = async (req, res) => {
  try {
    const { species, breed, location, availability, search, page = 1, limit = 12 } = req.query;

    const query = {};

    if (species) query.species = species;
    if (breed) query.breed = new RegExp(breed, 'i');
    if (location) query.location = new RegExp(location, 'i');
    if (availability) query.availability = availability;
    if (search) {
      query.$or = [
        { name: new RegExp(search, 'i') },
        { breed: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') }
      ];
    }

    const pets = await Pet.find(query)
      .populate('shelter', 'name email')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Pet.countDocuments(query);

    res.json({
      pets,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single pet
// @route   GET /api/pets/:id
// @access  Public
exports.getPetById = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id).populate('shelter', 'name email phone');

    if (!pet) {
      return res.status(404).json({ message: 'Pet not found' });
    }

    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new pet
// @route   POST /api/pets
// @access  Private/Shelter
exports.createPet = async (req, res) => {
  try {
    const petData = {
      ...req.body,
      shelter: req.user._id
    };

    const pet = await Pet.create(petData);
    res.status(201).json(pet);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update pet
// @route   PUT /api/pets/:id
// @access  Private/Shelter
exports.updatePet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ message: 'Pet not found' });
    }

    // Check if user owns this pet
    if (pet.shelter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this pet' });
    }

    const updatedPet = await Pet.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedPet);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete pet
// @route   DELETE /api/pets/:id
// @access  Private/Shelter
exports.deletePet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ message: 'Pet not found' });
    }

    // Check if user owns this pet
    if (pet.shelter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this pet' });
    }

    await Pet.findByIdAndDelete(req.params.id);
    res.json({ message: 'Pet removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get shelter's pets
// @route   GET /api/pets/shelter/my-pets
// @access  Private/Shelter
exports.getShelterPets = async (req, res) => {
  try {
    const pets = await Pet.find({ shelter: req.user._id }).sort({ createdAt: -1 });
    res.json(pets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

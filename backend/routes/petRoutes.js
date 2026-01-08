const express = require('express');
const router = express.Router();
const {
  getPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
  getShelterPets
} = require('../controllers/petController');
const { protect, shelterOnly } = require('../middleware/auth');

router.get('/', getPets);
router.get('/shelter/my-pets', protect, shelterOnly, getShelterPets);
router.get('/:id', getPetById);
router.post('/', protect, shelterOnly, createPet);
router.put('/:id', protect, shelterOnly, updatePet);
router.delete('/:id', protect, shelterOnly, deletePet);

module.exports = router;

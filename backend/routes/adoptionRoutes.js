const express = require('express');
const router = express.Router();
const {
  createAdoption,
  getUserAdoptions,
  getShelterAdoptions,
  updateAdoptionStatus,
  getAdoptionById
} = require('../controllers/adoptionController');
const { protect, shelterOnly } = require('../middleware/auth');

router.post('/', protect, createAdoption);
router.get('/my-applications', protect, getUserAdoptions);
router.get('/shelter/applications', protect, shelterOnly, getShelterAdoptions);
router.get('/:id', protect, getAdoptionById);
router.put('/:id', protect, shelterOnly, updateAdoptionStatus);

module.exports = router;

const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Pet name is required'],
    trim: true
  },
  species: {
    type: String,
    required: [true, 'Species is required'],
    enum: ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other']
  },
  breed: {
    type: String,
    required: [true, 'Breed is required'],
    trim: true
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: 0
  },
  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: ['Male', 'Female']
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  vaccinationStatus: {
    type: String,
    required: [true, 'Vaccination status is required'],
    enum: ['Fully Vaccinated', 'Partially Vaccinated', 'Not Vaccinated']
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0,
    default: 0
  },
  availability: {
    type: String,
    enum: ['Available', 'Adopted', 'Pending'],
    default: 'Available'
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/400x300?text=Pet+Image'
  },
  shelter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Pet', petSchema);

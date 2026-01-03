const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
  pet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pet',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  message: {
    type: String,
    required: [true, 'Application message is required']
  },
  userDetails: {
    phone: String,
    address: String,
    experience: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Adoption', adoptionSchema);

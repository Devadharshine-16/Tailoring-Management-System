// measurementModel.js
const mongoose = require('mongoose');

const measurementSchema = new mongoose.Schema({
  customerName: String,
  chest: Number,
  waist: Number,
  hip: Number,
  sleeveLength: Number,
  pantLength: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Measurement', measurementSchema);

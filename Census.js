const mongoose = require('mongoose');

const censusSchema = new mongoose.Schema(
  {
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    zip: { type: String, required: true, trim: true },
    numberOfPeople: { type: Number, required: true, min: 1 },
    year: { type: Number, required: true },
    censusTaker: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Census', censusSchema);
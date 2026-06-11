const mongoose = require('mongoose');

const motorcycleSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true, trim: true, maxlength: 80 },
    model: { type: String, required: true, trim: true, maxlength: 100 },
    year: { type: Number, required: true, min: 1885 },
    engineCapacity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 }
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Motorcycle', motorcycleSchema);

const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true, trim: true, maxlength: 80 },
    model: { type: String, required: true, trim: true, maxlength: 100 },
    year: { type: Number, required: true, min: 1886 },
    color: { type: String, required: true, trim: true, maxlength: 50 },
    price: { type: Number, required: true, min: 0 }
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Car', carSchema);

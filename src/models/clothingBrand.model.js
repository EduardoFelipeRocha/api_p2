const mongoose = require('mongoose');

const clothingBrandSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    country: { type: String, required: true, trim: true, maxlength: 80 },
    category: { type: String, required: true, trim: true, maxlength: 80 },
    foundedYear: { type: Number, required: true, min: 1000 }
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('ClothingBrand', clothingBrandSchema);

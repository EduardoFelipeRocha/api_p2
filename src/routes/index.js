const express = require('express');
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const createResourceRouter = require('./resource.routes');
const Car = require('../models/car.model');
const Motorcycle = require('../models/motorcycle.model');
const ClothingBrand = require('../models/clothingBrand.model');
const schemas = require('../validations/resource.schemas');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/cars', createResourceRouter(Car, 'Carro', {
  idParam: schemas.idParam,
  create: schemas.createCarSchema,
  update: schemas.updateCarSchema
}));
router.use('/motorcycles', createResourceRouter(Motorcycle, 'Moto', {
  idParam: schemas.idParam,
  create: schemas.createMotorcycleSchema,
  update: schemas.updateMotorcycleSchema
}));
router.use('/clothing-brands', createResourceRouter(ClothingBrand, 'Marca de roupa', {
  idParam: schemas.idParam,
  create: schemas.createClothingBrandSchema,
  update: schemas.updateClothingBrandSchema
}));

module.exports = router;

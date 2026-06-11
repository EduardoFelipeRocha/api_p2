const { z } = require('zod');
const { idParam } = require('./common.schemas');

const currentYear = new Date().getFullYear() + 1;

const carBody = z.object({
  brand: z.string().trim().min(2).max(80),
  model: z.string().trim().min(1).max(100),
  year: z.number().int().min(1886).max(currentYear),
  color: z.string().trim().min(2).max(50),
  price: z.number().min(0)
});

const motorcycleBody = z.object({
  brand: z.string().trim().min(2).max(80),
  model: z.string().trim().min(1).max(100),
  year: z.number().int().min(1885).max(currentYear),
  engineCapacity: z.number().int().positive(),
  price: z.number().min(0)
});

const clothingBrandBody = z.object({
  name: z.string().trim().min(2).max(100),
  country: z.string().trim().min(2).max(80),
  category: z.string().trim().min(2).max(80),
  foundedYear: z.number().int().min(1000).max(currentYear)
});

function bodySchema(body) {
  return z.object({ body });
}

function updateSchema(body) {
  return z.object({
    body: body.partial().refine((value) => Object.keys(value).length > 0, 'Informe ao menos um campo.'),
    params: idParam.shape.params
  });
}

module.exports = {
  createCarSchema: bodySchema(carBody),
  updateCarSchema: updateSchema(carBody),
  createMotorcycleSchema: bodySchema(motorcycleBody),
  updateMotorcycleSchema: updateSchema(motorcycleBody),
  createClothingBrandSchema: bodySchema(clothingBrandBody),
  updateClothingBrandSchema: updateSchema(clothingBrandBody),
  idParam
};

const mongoose = require('mongoose');
const HttpError = require('../utils/httpError');

function createResourceController(Model, resourceName) {
  return {
    async list(_req, res) {
      const items = await Model.find().sort({ createdAt: -1 });
      res.json(items);
    },

    async get(req, res) {
      validateObjectId(req.params.id);
      const item = await Model.findById(req.params.id);

      if (!item) {
        throw new HttpError(404, `${resourceName} nao encontrado.`);
      }

      res.json(item);
    },

    async create(req, res) {
      const item = await Model.create(req.validated.body);
      res.status(201).json(item);
    },

    async update(req, res) {
      validateObjectId(req.params.id);
      const item = await Model.findByIdAndUpdate(req.params.id, req.validated.body, {
        new: true,
        runValidators: true
      });

      if (!item) {
        throw new HttpError(404, `${resourceName} nao encontrado.`);
      }

      res.json(item);
    },

    async remove(req, res) {
      validateObjectId(req.params.id);
      const item = await Model.findByIdAndDelete(req.params.id);

      if (!item) {
        throw new HttpError(404, `${resourceName} nao encontrado.`);
      }

      res.status(204).send();
    }
  };
}

function validateObjectId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new HttpError(400, 'ID invalido.');
  }
}

module.exports = createResourceController;

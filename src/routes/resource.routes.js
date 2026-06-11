const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const validate = require('../middlewares/validate');
const { authenticate, authorize } = require('../middlewares/auth');
const createResourceController = require('../controllers/resource.controller');

function createResourceRouter(Model, resourceName, schemas) {
  const router = express.Router();
  const controller = createResourceController(Model, resourceName);

  router.use(authenticate);
  router.get('/', asyncHandler(controller.list));
  router.get('/:id', validate(schemas.idParam), asyncHandler(controller.get));
  router.post('/', authorize('admin'), validate(schemas.create), asyncHandler(controller.create));
  router.put('/:id', authorize('admin'), validate(schemas.update), asyncHandler(controller.update));
  router.delete('/:id', authorize('admin'), validate(schemas.idParam), asyncHandler(controller.remove));

  return router;
}

module.exports = createResourceRouter;

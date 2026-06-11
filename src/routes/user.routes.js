const express = require('express');
const userController = require('../controllers/user.controller');
const asyncHandler = require('../utils/asyncHandler');
const validate = require('../middlewares/validate');
const { authenticate, authorize } = require('../middlewares/auth');
const { createUserSchema, updateUserSchema, sqlIdParam } = require('../validations/user.schemas');

const router = express.Router();

router.use(authenticate);
router.get('/', authorize('admin'), asyncHandler(userController.list));
router.get('/:id', validate(sqlIdParam), asyncHandler(userController.get));
router.post('/', authorize('admin'), validate(createUserSchema), asyncHandler(userController.create));
router.put('/:id', validate(updateUserSchema), asyncHandler(userController.update));
router.delete('/:id', authorize('admin'), validate(sqlIdParam), asyncHandler(userController.remove));

module.exports = router;

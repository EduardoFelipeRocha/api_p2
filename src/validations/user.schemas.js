const { z } = require('zod');
const { sqlIdParam } = require('./common.schemas');

const password = z.string().min(8, 'Senha deve ter pelo menos 8 caracteres.').max(100);
const role = z.enum(['user', 'admin']);

const registerSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(160),
    password
  })
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().trim().email().max(160),
    password: z.string().min(1)
  })
});

const createUserSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(160),
    password,
    role: role.default('user')
  })
});

const updateUserSchema = z.object({
  params: sqlIdParam.shape.params,
  body: z.object({
    name: z.string().trim().min(2).max(120).optional(),
    email: z.string().trim().email().max(160).optional(),
    password: password.optional(),
    role: role.optional()
  }).refine((value) => Object.keys(value).length > 0, 'Informe ao menos um campo.')
});

module.exports = {
  registerSchema,
  loginSchema,
  createUserSchema,
  updateUserSchema,
  sqlIdParam
};

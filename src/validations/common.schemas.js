const { z } = require('zod');

const idParam = z.object({
  params: z.object({
    id: z.string().min(1, 'ID obrigatorio.')
  })
});

const sqlIdParam = z.object({
  params: z.object({
    id: z.coerce.number().int().positive('ID invalido.')
  })
});

module.exports = {
  idParam,
  sqlIdParam
};

const Joi = require("joi");

const createShema = Joi.object({
  name: Joi.string().required(),
  slug: Joi.string()
    .optional()
    .pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  order: Joi.number().default(0).optional(),
  parentId: Joi.string().alphanum().optional(),
});

const categoryValidation = {
    createShema,
};

module.exports = categoryValidation;

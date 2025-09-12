import Joi from "joi";

export const createThemeSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100).required(),
  description: Joi.string().trim().min(10).max(500).required(),
  user_id: Joi.number().integer().required()
});

export const updateThemeSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100),
  description: Joi.string().trim().min(10).max(500),
  user_id: Joi.number().integer()
}).or("name", "description", "user_id"); // At least one field must be provided for update
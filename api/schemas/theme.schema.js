import Joi from "joi";

export const createThemeSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100).required(),
  description: Joi.string().trim().max(500).required(),
});

export const updateThemeSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100),
  description: Joi.string().trim().max(500),
}).or("name", "description"); // At least one field must be provided for update
import Joi from "joi";

export const createPostSchema = Joi.object({
  content: Joi.trim().string().min(3).max(1000).required(),
  theme_id: Joi.number().integer().required(),
  user_id: Joi.number().integer().required()
});

export const updatePostSchema = Joi.object({
  content: Joi.trim().string().min(3).max(1000),
  theme_id: Joi.number().integer(),
  user_id: Joi.number().integer()
}).or("content", "theme_id", "user_id"); // At least one field must be provided for update
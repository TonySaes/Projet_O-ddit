import Joi from "joi";

export const createPostSchema = Joi.object({
  content: Joi.string().trim().min(3).max(1000).required(),
  theme_id: Joi.number().integer().positive().required(),
});

export const updatePostSchema = Joi.object({
  content: Joi.string().trim().min(3).max(1000),
});
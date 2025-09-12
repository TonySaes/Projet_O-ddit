import Joi from "joi";

export const createPostSchema = Joi.object({
  content: Joi.string().trim().min(3).max(1000).required(),
});

export const updatePostSchema = Joi.object({
  content: Joi.string().trim().min(3).max(1000),
});
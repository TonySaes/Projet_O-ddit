import Joi from "joi";

export const createCommentSchema = Joi.object({
  content: Joi.string().trim().min(3).max(1000).required(),
});

export const updateCommentSchema = Joi.object({
  content: Joi.string().trim().min(3).max(1000),
});

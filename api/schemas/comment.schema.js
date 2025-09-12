import Joi from "joi";

export const createCommentSchema = Joi.object({
  content: Joi.string().trim().min(3).max(1000).required(),
  post_id: Joi.number().integer().positive().required(),
});

export const updateCommentSchema = Joi.object({
  content: Joi.string().trim().min(3).max(1000),
});

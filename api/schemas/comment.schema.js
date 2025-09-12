import Joi from "joi";

export const createCommentSchema = Joi.object({
  content: Joi.string().trim().min(3).max(1000).required(),
  post_id: Joi.number().integer().required(),
  user_id: Joi.number().integer().required()
});

export const updateCommentSchema = Joi.object({
  content: Joi.string().trim().min(3).max(1000),
  post_id: Joi.number().integer(),
  user_id: Joi.number().integer()
}).or("content", "post_id", "user_id"); // At least one field must be provided for update


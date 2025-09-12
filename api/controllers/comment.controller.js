import Joi from "joi";
import { Comment, Post, Theme, User } from "../models/index.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
import { httpStatusCodes } from "../utils/http-status-code.js";
import { createCommentSchema, updateCommentSchema } from "../schemas/index.js";

export const commentController = {

  // Method to create a new comment
  async createComment(req, res) {
    const commentData = Joi.attempt(req.body, createCommentSchema);
    const userId = req.user.id;
    const post = await Post.findOne({ where: { id: commentData.post_id } });
    if (!post) {
      throw new NotFoundError("Post not found");
    }
    const newComment = await Comment.create({ ...commentData, user_id: userId });
    res.status(httpStatusCodes.CREATED).json({ message: "Comment created successfully", comment: newComment });
  },

  // Method to delete a comment by id
  async deleteCommentById(req, res) {
    const { id } = req.params;
    const comment = await Comment.findOne({ where: { id } });
    if (!comment) {
      throw new NotFoundError("Comment not found");
    }
    await comment.destroy();
    res.status(httpStatusCodes.NO_CONTENT).json({ message: "Comment deleted successfully" });
  },
    
  // Method to get all comments
  async getAllComments(req, res) {
    const comments = await Comment.findAll({
      order: [["created_at", "DESC"]],
      include: [{ 
        model: User,
        as: "author",
        attributes: ["id", "username"] 
      }, { 
        model: Post,
        as: "post",
        attributes: ["id", "content"],
        include: {
          model: Theme,
          as: "theme",
          attributes: ["id", "name"]
        }
      }]
    });
    res.status(httpStatusCodes.OK).json({ comments });
  },

  // Method to get a comment by id
  async getCommentById(req, res) {
    const { id } = req.params;
    const comment = await Comment.findOne({
      where: { id },
      include: [{ 
        model: User,
        as: "author",
        attributes: ["id", "username"] 
      }, { 
        model: Post,
        as: "post",
        attributes: ["id", "content"],
        include: {
          model: Theme,
          as: "theme",
          attributes: ["id", "name"]
        }
      }]
    });
    if (!comment) {
      throw new NotFoundError("Comment not found");
    }
    res.status(httpStatusCodes.OK).json({ comment });
  },

  // Method to update a comment by id
  async updateCommentById(req, res) {
    const { id } = req.params;
    const commentData = Joi.attempt(req.body, updateCommentSchema);
    const userId = req.user.id;
    commentData.user_id = userId;
    const comment = await Comment.findOne({ where: { id } });
    if (!comment) {
      throw new NotFoundError("Comment not found");
    }
    // Check if the comment belongs to the user or if the user is a moderator/admin
    if (comment.user_id !== userId && (req.user.role !== "admin" && req.user.role !== "moderator")) {
      throw new BadRequestError("You do not have permission to update this comment");
    }
    await comment.update(commentData);
    res.status(httpStatusCodes.OK).json({ message: "Comment updated successfully", comment });
  },

  // Method to get all comments by post id
  async getCommentsByPostId(req, res) {
    const { postId } = req.params;
    const post = await Post.findOne({ where: { id: postId } });
    if (!post) {
      throw new NotFoundError("Post not found");
    }
    const comments = await Comment.findAll({
      where: { post_id: postId },
      order: [["created_at", "DESC"]],
      include: [{ 
        model: User,
        as: "author",
        attributes: ["id", "username"] 
      }, { 
        model: Post,
        as: "post",
        attributes: ["id", "content"],
        include: {
          model: Theme,
          as: "theme",
          attributes: ["id", "name"]
        }
      }]
    });
    res.status(httpStatusCodes.OK).json({ comments });
  },

  // Method to get all comments by user id
  async getCommentsByUserId(req, res) {
    const { userId } = req.params;
    const user = await User.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundError("User not found");
    }
    const comments = await Comment.findAll({
      where: { user_id: userId },
      order: [["created_at", "DESC"]],
      include: [{ 
        model: Post,
        as: "post",
        attributes: ["id", "content"],
        include: {
          model: Theme,
          as: "theme",
          attributes: ["id", "name"]
        }
      }]
    });
    res.status(httpStatusCodes.OK).json({ comments });
  },

  // Method to get all comments with pagination
  async getCommentsByPage(req, res) {
    const { page } = req.params;
    const limit = 10; // Number of comments per page
    const offset = (page - 1) * limit;
    const { count, rows: comments } = await Comment.findAndCountAll({
      limit,
      offset,
      order: [["created_at", "DESC"]],
      include: [{ 
        model: User,
        as: "author",
        attributes: ["id", "username"] 
      }, { 
        model: Post,
        as: "post",
        attributes: ["id", "content"],
        include: {
          model: Theme,
          as: "theme",
          attributes: ["id", "name"]
        }
      }]
    });
    const totalPages = Math.ceil(count / limit);
    res.status(httpStatusCodes.OK).json({ 
      currentPage: parseInt(page),
      totalPages,
      totalComments: count,
      comments 
    });
  },
};

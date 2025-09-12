import Joi from "joi";
import { Post, Theme, User } from "../models/index.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
import { httpStatusCodes } from "../utils/http-status-code.js";
import { createPostSchema, updatePostSchema } from "../schemas/index.js";

export const postController = {

  // Method to create a new post
  async createPost(req, res) {
    const postData = Joi.attempt(req.body, createPostSchema);
    const userId = req.user.id;
    const theme = await Theme.findOne({ where: { id: postData.theme_id } });
    if (!theme) {
      throw new NotFoundError("Theme not found");
    }
    const newPost = await Post.create({ ...postData, user_id: userId });
    res.status(httpStatusCodes.CREATED).json({ message: "Post created successfully", post: newPost });
  },

  // Method to delete a post by id
  async deletePostById(req, res) {
    const { id } = req.params;
    const post = await Post.findOne({ where: { id } });
    if (!post) {
      throw new NotFoundError("Post not found");
    }
    await post.destroy();
    res.status(httpStatusCodes.NO_CONTENT).json({ message: "Post deleted successfully" });
  },
    
  // Method to get all posts
  async getAllPosts(req, res) {
    const posts = await Post.findAll({
      order: [["created_at", "DESC"]],
      include: [{ 
        model: User,
        as: "author", 
        attributes: ["id", "username"] 
      }, { 
        model: Theme,
        as: "theme",
        attributes: ["id", "name"] 
      }]
    });
    res.status(httpStatusCodes.OK).json({ posts });
  },

  // Method to get a post by id
  async getPostById(req, res) {
    const { id } = req.params;
    const post = await Post.findOne({
      where: { id },
      include: [{ 
        model: User,
        as: "author",
        attributes: ["id", "username"] 
      }, { 
        model: Theme,
        as: "theme",
        attributes: ["id", "name"] 
      }]
    });
    if (!post) {
      throw new NotFoundError("Post not found");
    }
    res.status(httpStatusCodes.OK).json({ post });
  },

  // Method to update a post by id
  async updatePostById(req, res) {
    const { id } = req.params;
    const postData = Joi.attempt(req.body, updatePostSchema);
    const userId = req.user.id;
    postData.user_id = userId;
    const post = await Post.findOne({ where: { id } });
    if (!post) {
      throw new NotFoundError("Post not found");
    }
    // Check if the user is the owner of the post or an admin
    if (post.user_id !== userId && (req.user.role !== "admin" || req.user.role !== "moderator")) {
      throw new BadRequestError("You do not have permission to update this post");
    }
    await post.update(postData);
    res.status(httpStatusCodes.OK).json({ message: "Post updated successfully", post });
  },

  // Method to get all posts by theme id
  async getPostsByThemeId(req, res) {
    const { themeId } = req.params;
    const theme = await Theme.findOne({ where: { id: themeId } });
    if (!theme) {
      throw new NotFoundError("Theme not found");
    }
    const posts = await Post.findAll({
      where: { theme_id: themeId },
      order: [["created_at", "DESC"]],
      include: [{ 
        model: User,
        as: "author",
        attributes: ["id", "username"] 
      }, { 
        model: Theme,
        as: "theme",
        attributes: ["id", "name"] 
      }]
    });
    res.status(httpStatusCodes.OK).json({ posts });
  },

  // Method to get all posts by user id
  async getPostsByUserId(req, res) {
    const { userId } = req.params;
    const user = await User.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundError("User not found");
    }
    const posts = await Post.findAll({
      where: { user_id: userId },
      order: [["created_at", "DESC"]],
      include: [{ 
        model: User,
        as: "author",
        attributes: ["id", "username"] 
      }, { 
        model: Theme,
        as: "theme",
        attributes: ["id", "name"] 
      }]
    });
    res.status(httpStatusCodes.OK).json({ posts });
  },

  // Method to get all posts with pagination
  async getPostsByPage(req, res) {
    const { page } = req.params;
    const limit = 10; // Number of posts per page
    const offset = (page - 1) * limit;
    const { count, rows: posts } = await Post.findAndCountAll({
      limit,
      offset,
      order: [["created_at", "DESC"]],
      include: [{ 
        model: User,
        as: "author", 
        attributes: ["id", "username"] 
      }, { 
        model: Theme,
        as: "theme",
        attributes: ["id", "name"] 
      }]
    });
    const totalPages = Math.ceil(count / limit);
    res.status(httpStatusCodes.OK).json({ 
      currentPage: parseInt(page),
      totalPages,
      totalPosts: count,
      posts 
    });
  },
    
};

import Joi from "joi";
import { Theme, Post, Comment, User } from "../models/index.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
import { httpStatusCodes } from "../utils/http-status-code.js";
import { createThemeSchema, updateThemeSchema } from "../schemas/index.js";

export const themeController = {
  
  // Method to create a new theme
  async createTheme(req, res) {
    const themeData = Joi.attempt(req.body, createThemeSchema);
    const userId = req.user.id;
    // Check if a theme with the same name already exists
    const existingTheme = await Theme.findOne({ where: { name: themeData.name } });
    if (existingTheme) {
      throw new BadRequestError("Theme with this name already exists");
    }
    const newTheme = await Theme.create({ ...themeData, user_id: userId });
    res.status(httpStatusCodes.CREATED).json({ message: "Theme created successfully", theme: newTheme });
  },
    
  // Method to delete a theme by id
  async deleteThemeById(req, res) {
    const { id } = req.params;
    const theme = await Theme.findOne({ where: { id } });
    if (!theme) {
      throw new NotFoundError("Theme not found");
    }
    await theme.destroy();
    res.status(httpStatusCodes.NO_CONTENT).json({ message: "Theme deleted successfully" });
  },

  // Method to get all themes
  async getAllThemes(req, res) {
    const themes = await Theme.findAll({ order: [["name", "ASC"]] });
    res.status(httpStatusCodes.OK).json({ themes });
  },

  // Method to get all themes with their posts and comments
  async getAllThemesWithPostsAndComments(req, res) {
    const themes = await Theme.findAll({
      order: [["name", "ASC"]],
      attributes: ["name", "description", "created_at"],
      include: {
        model: Post,
        as: "posts",
        order: [["created_at", "DESC"]],
        attributes: ["content", "created_at"],
        include: {
          model: Comment,
          as: "comments",
          order: [["created_at", "DESC"]],
          attributes: ["content", "created_at"],
          include: {
            model: User,
            as: "author",
            attributes: ["username"]
          }
        }
      }
    });
    res.status(httpStatusCodes.OK).json({ themes });
  },

  // Method to get a theme by id
  async getThemeById(req, res) {
    const { id } = req.params;
    const theme = await Theme.findOne({ where: { id } });
    if (!theme) {
      throw new NotFoundError("Theme not found");
    }
    res.status(httpStatusCodes.OK).json({ theme });
  },
  
  // Method to update a theme by id
  async updateThemeById(req, res) {
    const { id } = req.params;
    const themeData = Joi.attempt(req.body, updateThemeSchema);
    console.log(themeData);
    const userId = req.user.id;
    themeData.user_id = userId;
    // Check if the theme exists
    const theme = await Theme.findOne({ where: { id } });
    if (!theme) {
      throw new NotFoundError("Theme not found");
    }
    if (themeData.name && themeData.name !== theme.name) {
      const existingTheme = await Theme.findOne({ where: { name: themeData.name } });
      if (existingTheme) {
        throw new BadRequestError("Theme with this name already exists");
      }
    }
    await theme.update(themeData);
    res.status(httpStatusCodes.OK).json({ message: "Theme updated successfully", theme });
  },
  
};
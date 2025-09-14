import Joi from "joi";

import { Tag } from "../models/index.js";
import { ConflictError, NotFoundError } from "../utils/errors.js";
import { httpStatusCodes } from "../utils/http-status-code.js";
import { createTagSchema, updateTagSchema } from "../schemas/index.js";

export const tagController = {

  // Method to create a new tag (admin only)
  async createTag(req, res) {
    // Validate the request body
    const tagData = Joi.attempt(req.body, createTagSchema);

    // Check if a tag with the same name already exists
    const existingTag = await Tag.findOne({ where: { name: tagData.name } });
    if (existingTag) {
      throw new ConflictError("Tag with this name already exists");
    }

    // Create the new tag
    const newTag = await Tag.create(tagData);

    // Respond with the created tag
    res.status(httpStatusCodes.CREATED).json({ message: "Tag created successfully", tag: newTag });
  },

  // Method to delete a specific tag by ID (admin only)
  async deleteTag(req, res) {
    const tagId = req.params.id;

    // Find the tag by ID
    const tag = await Tag.findByPk(tagId);
    if (!tag) {
      throw new NotFoundError("Tag not found");
    }

    // Delete the tag
    await tag.destroy();

    // Respond with a success message
    res.status(httpStatusCodes.NO_CONTENT).json({ message: "Tag deleted successfully" });
  },

  // Method to retrieve all tags (admin only)
  async getAllTags(req, res) {
    const tags = await Tag.findAll({ order: [["name", "ASC"]] });
    res.status(httpStatusCodes.OK).json({ tags });
  },

  // Method to retrieve a specific tag by ID (admin only)
  async getTagById(req, res) {
    const tagId = req.params.id;
    const tag = await Tag.findByPk(tagId);

    if (!tag) {
      throw new NotFoundError("Tag not found");
    }

    res.status(httpStatusCodes.OK).json({ tag });
  },

  // Method to update a specific tag by ID (admin only)
  async updateTag(req, res) {
    const tagId = req.params.id;

    // Validate the request body
    const tagData = Joi.attempt(req.body, updateTagSchema);
    
    // Find the tag by ID
    const tag = await Tag.findByPk(tagId);
    if (!tag) {
      throw new NotFoundError("Tag not found");
    }

    // Update the tag
    await tag.update(tagData);

    // Respond with the updated tag
    res.status(httpStatusCodes.OK).json({ message: "Tag updated successfully", tag });
  },
};
import { Router } from "express";
import { tagController } from "../controllers/index.js";
import { authenticate, isAllowed } from "../middlewares/auth.middleware.js";
import { checkId } from "../middlewares/check-id.middleware.js";

export const tagRouter = Router();

// route to create a new tag (admin only)
tagRouter.post("/tags", authenticate, isAllowed("admin"), tagController.createTag);

// route to retrieve all tags (admin only)
tagRouter.get("/tags", authenticate, isAllowed("admin"), tagController.getAllTags);

// route to retrieve a specific tag by ID (admin only)
tagRouter.get("/tags/:id", authenticate, isAllowed("admin"), checkId, tagController.getTagById);

// route to update a specific tag by ID (admin only)
tagRouter.patch("/tags/:id", authenticate, isAllowed("admin"), checkId, tagController.updateTag);

// route to delete a specific tag by ID (admin only)
tagRouter.delete("/tags/:id", authenticate, isAllowed("admin"), checkId, tagController.deleteTag);
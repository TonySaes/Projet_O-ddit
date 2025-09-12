import { Router } from "express";
import { postController } from "../controllers/index.js";
import { authenticate, isAllowed } from "../middlewares/auth.middleware.js";
import { checkId } from "../middlewares/check-id.middleware.js";

export const postRouter = Router();

// Route to get all posts
postRouter.get("/", authenticate, isAllowed("user"), postController.getAllPosts);
// Route to create a new post
postRouter.post("/", authenticate, isAllowed("user"), postController.createPost);
// Route to get a post by id
postRouter.get("/:id", authenticate, checkId, isAllowed("user"), postController.getPostById);
// Route to update a post by id
postRouter.patch("/:id", authenticate, checkId, isAllowed("moderator"), postController.updatePostById);
// Route to delete a post by id
postRouter.delete("/:id", authenticate, checkId, isAllowed("admin"), postController.deletePostById);
// Route to get all posts by theme id
postRouter.get("/themes/:themeId", authenticate, checkId, isAllowed("user"), postController.getPostsByThemeId);
// Route to get all posts by user id
postRouter.get("/users/:userId", authenticate, checkId, isAllowed("user"), postController.getPostsByUserId);
// Route to get all posts with pagination
postRouter.get("/page/:page", authenticate, isAllowed("user"), postController.getPostsByPage);

import {  Router } from "express";
import { commentController } from "../controllers/index.js";
import { authenticate, isAllowed } from "../middlewares/auth.middleware.js";
import { checkId } from "../middlewares/check-id.middleware.js";

export const commentRouter = Router();

// Route to get all comments
commentRouter.get("/", authenticate, isAllowed("user"), commentController.getAllComments);
// Route to create a new comment
commentRouter.post("/", authenticate, isAllowed("user"), commentController.createComment);
// Route to get a comment by id
commentRouter.get("/:id", authenticate, checkId, isAllowed("user"), commentController.getCommentById);
// Route to update a comment by id
commentRouter.patch("/:id", authenticate, checkId, isAllowed("moderator"), commentController.updateCommentById);
// Route to delete a comment by id
commentRouter.delete("/:id", authenticate, checkId, isAllowed("admin"), commentController.deleteCommentById);
// Route to get all comments by post id
commentRouter.get("/posts/:postId", authenticate, checkId, isAllowed("user"), commentController.getCommentsByPostId);
// Route to get all comments by user id
commentRouter.get("/users/:userId", authenticate, checkId, isAllowed("user"), commentController.getCommentsByUserId);
// Route to get all comments with pagination
commentRouter.get("/page/:page", authenticate, isAllowed("user"), commentController.getCommentsByPage);
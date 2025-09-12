import { Router } from "express";
import { authController } from "../controllers/index.js";
import { authenticate, isAllowed } from "../middlewares/auth.middleware.js";
import { checkId } from "../middlewares/check-id.middleware.js";

export const authRouter = Router();

// route to create a new user
authRouter.post("/auth/register", authController.registerUser);

// route for user authentication
authRouter.post("/auth/login", authController.login);

// route to retrieve the connected user's information
authRouter.get("/auth/me", authenticate, authController.getCurrentUser);

// route to retrieve all users (admin only)
authRouter.get("/users", authenticate, isAllowed("admin"), authController.getAllUsers);

// route to retrieve a user by id (admin only)
authRouter.get("/users/:id", authenticate, checkId, isAllowed("admin"), authController.getUserById);

// route to delete a user by id (admin only)
authRouter.delete("/users/:id", authenticate, checkId, isAllowed("admin"), authController.deleteUserById);

// route to update a user by id (specific user)
authRouter.patch("/users/:id", authenticate, checkId, isAllowed("user"), authController.updateUserById);
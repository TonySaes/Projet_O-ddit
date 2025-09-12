import { Router } from "express";
import { authController } from "../controllers/index.js";
import { authenticate } from "../middlewares/auth.middleware.js";

export const authRouter = Router();

// route to register
authRouter.post("/auth/register", authController.registerUser);

// route for user authentication
authRouter.post("/auth/login", authController.login);

// route to retrieve the connected user's information
authRouter.get("/auth/me", authenticate, authController.getCurrentUser);
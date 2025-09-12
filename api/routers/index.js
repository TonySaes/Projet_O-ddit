import { Router } from "express";
import { authRouter } from "./auth.router.js";
import { authenticate } from "../middlewares/auth.middleware.js";

export const apiRouter = Router();

apiRouter.get("/", (req, res) => {
  res.json({ 
    message: "Welcome to the Oddit API",
    description: "This is the API for the Oddit application, a forum for discussing various topics.",
    version : "1.0.0",
    author: "Tony Saes",
    base_get_routes: {
      themes: "/themes",
      posts: "/posts",
      comments: "/comments",
    }
  });
});

apiRouter.use(authRouter);

apiRouter.use(authenticate);
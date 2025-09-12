import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { authRouter } from "./auth.router.js";
import { themeRouter } from "./theme.router.js";
// import { postRouter } from "./post.router.js";
// import { commentRouter } from "./comment.router.js";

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

apiRouter.use("/themes", themeRouter);
// apiRouter.use("/posts", postRouter);
// apiRouter.use("/comments", commentRouter);
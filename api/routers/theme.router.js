import { Router } from "express";
import { themeController } from "../controllers/index.js";
import { authenticate, isAllowed } from "../middlewares/auth.middleware.js";
import { checkId } from "../middlewares/check-id.middleware.js";

export const themeRouter = Router();


// Route to get all themes, posts, and comments
themeRouter.get("/expand", authenticate, isAllowed("user"), themeController.getAllThemesWithPostsAndComments);
// Route to get all themes
themeRouter.get("/", authenticate, isAllowed("user"), themeController.getAllThemes);
// Route to create a new theme
themeRouter.post("/", authenticate, isAllowed("user"), themeController.createTheme);
// Route to get a theme by id
themeRouter.get("/:id", authenticate, checkId, isAllowed("user"), themeController.getThemeById);
// Route to update a theme by id
themeRouter.patch("/:id", authenticate, checkId, isAllowed("moderator"),  themeController.updateThemeById);
// Route to delete a theme by id
themeRouter.delete("/:id", authenticate, checkId, isAllowed("admin"), themeController.deleteThemeById);

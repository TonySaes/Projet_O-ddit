import { Comment } from "./comment.model.js";
import { Post } from "./post.model.js";
import { Role } from "./role.model.js";
import { Theme } from "./theme.model.js";
import { User } from "./user.model.js";
import { sequelize } from "./sequelize.client.js";

// Define associations between models

// User - Role (Many-to-One)
Role.hasMany(User, { foreignKey: {name: "role_id", allowNull: false}, as: "users" });
User.belongsTo(Role, { foreignKey: "role_id", as: "role" });

// User - Post (One-to-Many)
User.hasMany(Post, { foreignKey: {name: "user_id", allowNull: false}, as: "posts" });
Post.belongsTo(User, { foreignKey: "user_id", as: "author" });

// User - Comment (One-to-Many)
User.hasMany(Comment, { foreignKey: {name: "user_id", allowNull: false}, as: "comments" });
Comment.belongsTo(User, { foreignKey: "user_id", as: "author" });

// User - Theme (One-to-Many)
User.hasMany(Theme, { foreignKey: {name: "user_id", allowNull: false}, as: "themes" });
Theme.belongsTo(User, { foreignKey: "user_id", as: "user" });

// Post - Comment (One-to-Many)
Post.hasMany(Comment, { foreignKey: {name: "post_id", allowNull: false}, as: "comments" });
Comment.belongsTo(Post, { foreignKey: "post_id", as: "post" });

// Theme - Post (One-to-Many)
Theme.hasMany(Post, { foreignKey: {name: "theme_id", allowNull: false}, as: "posts" });
Post.belongsTo(Theme, { foreignKey: "theme_id", as: "theme" });

// Export models and sequelize instance
export {
  sequelize,
  User,
  Role,
  Post,
  Comment,
  Theme
};
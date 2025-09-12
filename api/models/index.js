import { Comment } from "./comment.model.js";
import { Post } from "./post.model.js";
import { Role } from "./role.model.js";
import { Theme } from "./theme.model.js";
import { User } from "./user.model.js";
import { sequelize } from "./sequelize.client.js";

// Define associations between models

// User - Role (Many-to-One)
Role.hasMany(User, { foreignKey: {name: "roleId", allowNull: false}, as: "users" });
User.belongsTo(Role, { foreignKey: "roleId", as: "role" });

// User - Post (One-to-Many)
User.hasMany(Post, { foreignKey: {name: "userId", allowNull: false}, as: "posts" });
Post.belongsTo(User, { foreignKey: "userId", as: "author" });

// User - Comment (One-to-Many)
User.hasMany(Comment, { foreignKey: {name: "userId", allowNull: false}, as: "comments" });
Comment.belongsTo(User, { foreignKey: "userId", as: "author" });

// Post - Comment (One-to-Many)
Post.hasMany(Comment, { foreignKey: {name: "postId", allowNull: false}, as: "comments" });
Comment.belongsTo(Post, { foreignKey: "postId", as: "post" });

// Theme - Post (One-to-Many)
Theme.hasMany(Post, { foreignKey: {name: "themeId", allowNull: false}, as: "posts" });
Post.belongsTo(Theme, { foreignKey: "themeId", as: "theme" });

// Export models and sequelize instance
export {
  sequelize,
  User,
  Role,
  Post,
  Comment,
  Theme
};
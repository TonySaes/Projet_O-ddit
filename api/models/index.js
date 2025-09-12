import { Comment } from "./comment.model.js";
import { Post } from "./post.model.js";
import { Role } from "./role.model.js";
import { Theme } from "./theme.model.js";
import { User } from "./user.model.js";
import { Tag } from "./tag.model.js";
import { sequelize } from "./sequelize.client.js";

// Role -> User (Many-to-One)
// MPD: user.role_id NOT NULL, ON DELETE RESTRICT, ON UPDATE CASCADE
Role.hasMany(User, {
  foreignKey: { name: "role_id", allowNull: false },
  as: "users",
  onUpdate: "CASCADE",
  onDelete: "RESTRICT",
});
User.belongsTo(Role, {
  foreignKey: { name: "role_id", allowNull: false },
  as: "role",
  onUpdate: "CASCADE",
  onDelete: "RESTRICT",
});

// User -> Post (One-to-Many)
// MPD: post.user_id NULLABLE, ON DELETE SET NULL, ON UPDATE CASCADE
User.hasMany(Post, {
  foreignKey: { name: "user_id", allowNull: true },
  as: "posts",
  onUpdate: "CASCADE",
  onDelete: "SET NULL",
});
Post.belongsTo(User, {
  foreignKey: { name: "user_id", allowNull: true },
  as: "author",
  onUpdate: "CASCADE",
  onDelete: "SET NULL",
});

// User -> Comment (One-to-Many)
// MPD: comment.user_id NULLABLE, ON DELETE SET NULL, ON UPDATE CASCADE
User.hasMany(Comment, {
  foreignKey: { name: "user_id", allowNull: true },
  as: "comments",
  onUpdate: "CASCADE",
  onDelete: "SET NULL",
});
Comment.belongsTo(User, {
  foreignKey: { name: "user_id", allowNull: true },
  as: "author",
  onUpdate: "CASCADE",
  onDelete: "SET NULL",
});

// User -> Theme (One-to-Many)
// MPD: theme.user_id NULLABLE, ON DELETE SET NULL, ON UPDATE CASCADE
User.hasMany(Theme, {
  foreignKey: { name: "user_id", allowNull: true },
  as: "themes",
  onUpdate: "CASCADE",
  onDelete: "SET NULL",
});
Theme.belongsTo(User, {
  foreignKey: { name: "user_id", allowNull: true },
  as: "user",
  onUpdate: "CASCADE",
  onDelete: "SET NULL",
});

// Post -> Comment (One-to-Many)
// MPD: comment.post_id NOT NULL, ON DELETE CASCADE, ON UPDATE CASCADE
Post.hasMany(Comment, {
  foreignKey: { name: "post_id", allowNull: false },
  as: "comments",
  onUpdate: "CASCADE",
  onDelete: "CASCADE",
});
Comment.belongsTo(Post, {
  foreignKey: { name: "post_id", allowNull: false },
  as: "post",
  onUpdate: "CASCADE",
  onDelete: "CASCADE",
});

// Theme -> Post (One-to-Many)
// MPD: post.theme_id NULLABLE, ON DELETE CASCADE, ON UPDATE CASCADE
Theme.hasMany(Post, {
  foreignKey: { name: "theme_id", allowNull: false },
  as: "posts",
  onUpdate: "CASCADE",
  onDelete: "CASCADE",
});
Post.belongsTo(Theme, {
  foreignKey: { name: "theme_id", allowNull: false },
  as: "theme",
  onUpdate: "CASCADE",
  onDelete: "CASCADE",
});

// Tag -> User (Many-to-One)
User.hasMany(Tag, {
  foreignKey: { name: "user_id", allowNull: true },
  as: "tags",
  onUpdate: "CASCADE",
  onDelete: "SET NULL",
});
Tag.belongsTo(User, {
  foreignKey: { name: "user_id", allowNull: true },
  as: "user",
  onUpdate: "CASCADE",
  onDelete: "SET NULL",
});

// Post -> Tag (Many-to-Many)

Tag.belongsToMany(Post, {
  through: "post_has_tag",
  foreignKey: "tag_id",
  otherKey: "post_id",
  as: "posts",
});
Post.belongsToMany(Tag, {
  through: "post_has_tag",
  foreignKey: "post_id",
  otherKey: "tag_id",
  as: "tags",
});

export { sequelize, User, Role, Post, Comment, Tag, Theme };

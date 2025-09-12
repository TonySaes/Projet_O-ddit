/* eslint-disable no-unused-vars */
import { Comment, Post, Theme, User, Role, Tag, sequelize } from "../models/index.js";
import argon2 from "argon2";

// Sample the database
console.log("🌱 Seeding des tables...");

// create roles
const role1 = await Role.create({ name: "admin" });
const role2 = await Role.create({ name: "user" });
const role3 = await Role.create({ name: "moderator" });

// create users
const hashedPassword1 = await argon2.hash("Tony123!");
const user1 = await User.create({ username: "tony", email: "tony@example.com", password: hashedPassword1, role_id: 1 });
const hashedPassword2 = await argon2.hash("Elisa123!");
const user2 = await User.create({ username: "elisa", email: "elisa@example.com", password: hashedPassword2, role_id: 3 });
const hashedPassword3 = await argon2.hash("Laura123!");
const user3 = await User.create({ username: "laura", email: "laura@example.com", password: hashedPassword3, role_id: 2 });
const hashedPassword4 = await argon2.hash("Mathieu123!");
const user4 = await User.create({ username: "mathieu", email: "mathieu@example.com", password: hashedPassword4, role_id: 2 });

// create themes
const theme1 = await Theme.create({ name: "Dark Mode", description: "Un thème sombre pour le confort des yeux", user_id: 1 });
const theme2 = await Theme.create({ name: "Anti-Spam", description: "Techniques pour éviter les spams", user_id: 2 });
const theme3 = await Theme.create({ name: "To-Do List", description: "Gérer vos tâches efficacement", user_id: 1 });
const theme4 = await Theme.create({ name: "Productivité", description: "Astuces pour améliorer votre productivité", user_id: 2 });

// create posts
const post1 = await Post.create({ content: "J'adore les thèmes sombres", theme_id: 1, user_id: 1 });
const post2 = await Post.create({ content: "Je n'aime pas les spams", theme_id: 2, user_id: 2 });
const post3 = await Post.create({ content: "Les listes de tâches sont pratiques", theme_id: 3, user_id: 1 });
const post4 = await Post.create({ content: "Comment améliorer sa productivité ?", theme_id: 4, user_id: 2 });
const post5 = await Post.create({ content: "Le thème sombre est meilleur pour les yeux", theme_id: 1, user_id: 1 });
const post6 = await Post.create({ content: "Les spams sont agaçants", theme_id: 2, user_id: 2 });
const post7 = await Post.create({ content: "Je gère mes tâches avec une application", theme_id: 3, user_id: 1 });
const post8 = await Post.create({ content: "La productivité est essentielle au travail", theme_id: 4, user_id: 2 });
const post9 = await Post.create({ content: "Le mode sombre réduit la fatigue oculaire", theme_id: 1, user_id: 1 });
const post10 = await Post.create({ content: "Les filtres anti-spam sont indispensables", theme_id: 2, user_id: 2 });

// create tags
const tag1 = await Tag.create({ name: "confort" });
const tag2 = await Tag.create({ name: "sécurité" });
const tag3 = await Tag.create({ name: "organisation" });

// create comments
const comment1 = await Comment.create({ content: "C'est génial!!", post_id: 1, user_id: 1 });
const comment2 = await Comment.create({ content: "Todo", post_id: 3, user_id: 1 });
const comment3 = await Comment.create({ content: "Liste des anniversaires", post_id: 2, user_id: 2 });
const comment4 = await Comment.create({ content: "Je n'aime pas les spams non plus", post_id: 2, user_id: 2 });
const comment5 = await Comment.create({ content: "Moi non plus", post_id: 2, user_id: 1 });
const comment6 = await Comment.create({ content: "Merci pour les conseils", post_id: 4, user_id: 2 });
const comment7 = await Comment.create({ content: "Je vais essayer ça", post_id: 4, user_id: 1 });
const comment8 = await Comment.create({ content: "Bonne idée", post_id: 3, user_id: 2 });

// associate tags with posts
await post1.addTags([tag1, tag2]);
await post2.addTags([tag2]);
await post3.addTags([tag3]);
await post4.addTags([tag1, tag3]);
await post5.addTags([tag1]);
await post6.addTags([tag2]);
await post7.addTags([tag3]);
await post8.addTags([tag1, tag2]);
await post9.addTags([tag1]);
await post10.addTags([tag2]);

console.log("🎉 Seeding completed successfully");
await sequelize.close();
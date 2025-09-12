import Joi from "joi";
import argon2 from "argon2";
import jwt from "jsonwebtoken";

import { User, Role } from "../models/index.js";
import { BadRequestError, ConflictError, NotFoundError, ForbiddenError } from "../utils/errors.js";
import { httpStatusCodes } from "../utils/http-status-code.js";
import { loginUserSchema, createUserSchema, updateUserSchema } from "../schemas/index.js";

export const authController = {

  // Method to delete a user by id (admin only)
  async deleteUserById(req, res) {
    const { id } = req.params;
    const user = await User.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundError("User not found");
    }
    await user.destroy();
    res.status(httpStatusCodes.NO_CONTENT).json({ message: "Utilisateur supprimé avec succès" });
  },

  // Method to retrieve all users (admin only)
  async getAllUsers(req, res) {
    const users = await User.findAll({
      include: {
        model: Role,
        as: "role",
        attributes: ["name"]
      },
      attributes: ["id", "username", "email"],
      order: [["username", "ASC"]]
    });
    res.status(httpStatusCodes.OK).json({ users });
  },

  // Method to retrieve the connected user's information
  async getCurrentUser(req, res) {
    const user = await User.findOne({ 
      where: { username: req.user.username }, 
      include: { 
        model: Role, 
        as: "role", 
        attributes: ["name"] 
      }, 
      attributes: ["username", "id"]
    });
    if (!user) {
      throw new NotFoundError("Utilisateur non trouvé");
    }
    res.status(httpStatusCodes.OK).json({ user });
  },

  // Method to retrieve a user by id (admin only)
  async getUserById(req, res) {
    const { id } = req.params;
    const user = await User.findOne({
      where: { id },
      include: { model: Role, as: "role", attributes: ["name"] },
      attributes: ["username", "id", "email"]
    });
    if (!user) {
      throw new NotFoundError("Utilisateur non trouvé");
    }
    res.status(httpStatusCodes.OK).json({ user });
  },

  // Method for user login
  async login(req, res) {
    const { username, password } = Joi.attempt(req.body, loginUserSchema);
      
    // Check that the user exists
    const user = await User.findOne({ 
      where: { username: username },
      include: { model: Role, as: "role", attributes: ["name"] }
    });
    if (!user) {
      throw new NotFoundError("Nom d'utilisateur invalide");
    }
  
    // Check the password
    const isPasswordValid = await argon2.verify(user.password, password);
    if (!isPasswordValid) {
      throw new ForbiddenError("Mot de passe invalide");
    }
  
    // Generate the JWT token
    const token = jwt.sign({ username: user.username, role: user.role.name }, process.env.JWT_SECRET, { expiresIn: "1h" });
  
    // Authenticate the user
    res.status(httpStatusCodes.OK).json({ message: "Connexion réussie", token, user: { id: user.id, username: user.username, role: user.role.name } });
  },

  // method to register a new user
  async registerUser(req, res) {
    const userData = Joi.attempt(req.body, createUserSchema);
    const userPassword = userData.password;
    const userConfirmPassword = req.body.confirmPassword;
    
    if (userData.confirmPassword) {
      // check that the passwords match
      if (userPassword !== userConfirmPassword) {
        throw new BadRequestError("Les mots de passe doivent être identiques");
      }
    }
    const hashedPassword = await argon2.hash(userPassword);
    
    // check if the user already exists
    const existingUser = await User.findOne({ 
      where: { username: userData.username },
      include: { model: Role, as: "role", attributes: ["name"] }
    });
    console.log(existingUser);
    if (existingUser) {
      throw new ConflictError("Le nom d'utilisateur est déjà uitilisé");
    }
    
    // set the default role to "user"
    if (!userData.role) {
      userData.role = "user";
    }
    const userRole = await Role.findOne({ where: { name: userData.role } });
    
    // create the new user
    const newUser = await User.create({ username: userData.username, password: hashedPassword, role_id: userRole.id });
    
    // send a success response
    res.status(httpStatusCodes.CREATED).json({ message: "Utilisateur créé avec succès", username: newUser.username, role: userData.role });
  },

  // Method to update a user by id (specific user)
  async updateUserById(req, res) {
    const { id } = req.params;
    const userData = Joi.attempt(req.body, updateUserSchema);
    
    const user = await User.findOne({ where: { id }, include: { model: Role, as: "role", attributes: ["name"] } });
    if (!user) {
      throw new NotFoundError("User not found");
    }

    // If username is being updated, check for uniqueness
    if (userData.username && userData.username !== user.username) {
      const existingUser = await User.findOne({ where: { username: userData.username } });
      if (existingUser) {
        throw new ConflictError("Le nom d'utilisateur est déjà utilisé");
      }
      user.username = userData.username;
    }

    // If password is being updated, hash the new password
    if (userData.password) {
      if (userData.password !== req.body.confirmPassword) {
        throw new BadRequestError("Les mots de passe doivent être identiques");
      }
      user.password = await argon2.hash(userData.password);
    }

    // If role is being updated, check if the role exists
    if (userData.role) {
      const userRole = await Role.findOne({ where: { name: userData.role } });
      if (!userRole) {
        throw new BadRequestError("Rôle invalide");
      }
      user.role_id = userRole.id;
    }

    const updatedUser = await user.save();
    const token = jwt.sign({ username: updatedUser.username, role: updatedUser.role.name }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.status(httpStatusCodes.OK).json({ message: "Utilisateur mis à jour avec succès", user: { id: updatedUser.id, username: updatedUser.username }, token });
  }
};
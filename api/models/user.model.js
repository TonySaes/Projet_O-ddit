import { Model, DataTypes } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class User extends Model {}

User.init(
  {
  // model attributes
    username: {
      type: DataTypes.STRING(50), // equivalent type VARCHAR(50)
      allowNull: false, // cannot set NULL value on this field
      unique: true, // cannot have 2 users with the same username
    },

    email: {
      type: DataTypes.STRING(100), // equivalent type VARCHAR(100)
      allowNull: false,
      unique: true,
    },

    password: {
      type: DataTypes.STRING, // equivalent type VARCHAR(255)
      allowNull: false,
    },

  },
  {
    sequelize,
    tableName: "user",
  }
);

import { Model, DataTypes } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class Tag extends Model {}

Tag.init(
  {
  // model attributes
    name: {
      type: DataTypes.TEXT, // equivalent type TEXT
      allowNull: false, // cannot set NULL value on this field
      unique: true, // there cannot be multiple tags with the same name
    },

    color: {
      type: DataTypes.CHAR(7), // equivalent CHAR(7): explicitly 7 characters
    }

  },
  {
  // configuration
    sequelize, // connection client
    tableName: "tag", // table name as desired in the database
  }
);
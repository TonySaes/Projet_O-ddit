import { DataTypes, Model } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class Role extends Model {}

Role.init(
  {
  // model attributes
    name: {
      type: DataTypes.STRING(20), // equivalent type VARCHAR(20)
      allowNull: false, // cannot set NULL value on this field
      unique: true, // cannot have 2 roles with the same name
      defaultValue: "user" 
    }
  },
  {
    sequelize,
    tableName: "role",
  }
);
import { DataTypes, Model } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class Theme extends Model {}

Theme.init(
  {
  // model attributes
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
    },

  },
  {
    sequelize,
    tableName: "theme",
  }
);

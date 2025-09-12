import { DataTypes, Model } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class Post extends Model {}

Post.init(
  {
    // model attributes
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "post",
  }
);
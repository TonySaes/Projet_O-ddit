import { DataTypes, Model } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class Comment extends Model {}

Comment.init(
  {
    // model attributes
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "comment",
  }
);

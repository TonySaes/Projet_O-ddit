import { sequelize } from "../models/index.js";

async function syncDatabase() {
  try {
    await sequelize.sync({ force: true });
    console.log("database synchronized");
  } catch (error) {
    console.error("Error synchronizing database:", error);
  }
  sequelize.close();
}

syncDatabase();

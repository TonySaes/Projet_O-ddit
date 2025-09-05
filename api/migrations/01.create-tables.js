import { sequelize } from "../models/index.js";

async function syncDatabase() {
  try {
    await sequelize.sync({ force: true });
    console.log("Base de données synchronisée avec succès.");
  } catch (error) {
    console.error("Erreur lors de la synchronisation de la base de données :", error);
  }
  sequelize.close();
}

syncDatabase();

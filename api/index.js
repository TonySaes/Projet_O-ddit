import express from "express";
import "dotenv/config";

import errorHandler from "./api/middlewares/errorHandler.js";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
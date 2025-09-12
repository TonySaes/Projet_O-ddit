import "dotenv/config";
import express from "express";
import cors from "cors";
import {  xss } from "express-xss-sanitizer";
import { apiRouter } from "./api/routers/index.js";
import { errorHandler, notFoundHandler } from "./api/middlewares/error.middleware.js";

// API port
const port = process.env.PORT || 3000;

// create the express application
const app = express();

// middleware to parse incoming JSON
app.use(express.json());

// middleware to handle XSS attacks
app.use(xss());

// middleware to handle CORS
app.use(cors());

// API router
app.use("/api", apiRouter);

// error handling middleware
app.use(errorHandler);

// middleware to handle not found routes
app.use(notFoundHandler);

// start the API
app.listen(port, () => {
  console.log(`🚀 Okanban is listening on http://localhost:${port}`);
});
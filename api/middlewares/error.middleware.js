import { httpStatusCodes } from "../utils/http-status-code.js";

// error handling middleware
export function errorHandler(err, _req, res, _next) {
  console.log(err);

  // is this a validation error?
  // if err.name is "ValidationError"
  if (err.name === "ValidationError") {
    return res.status(httpStatusCodes.BAD_REQUEST).json({
      error: "Validation error",
      details: err.message,
    });
  }

  if (err.name === "NotFoundError") {
    return res.status(httpStatusCodes.NOT_FOUND).json({
      error: "Not Found Error",
      details: err.message,
    });
  }

  if (err.name === "ForbiddenError") {
    return res.status(httpStatusCodes.FORBIDDEN).json({
      error: "Forbidden Error",
      details: err.message,
    });
  }

  if (err.name === "ConflictError") {
    return res.status(httpStatusCodes.CONFLICT).json({
      error: "Conflict Error",
      details: err.message,
    });
  }

  if (err.name === "HttpError") {
    return res.status(err.statusCode).json({
      error: "Http Error",
      details: err.message,
    });
  }

  res.status(httpStatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Unexpected server error. Please try again later."});
}

// middleware to handle not found routes
export function notFoundHandler(req, res) {
  res.status(httpStatusCodes.NOT_FOUND).json({ error: "Ressource not found" });
}
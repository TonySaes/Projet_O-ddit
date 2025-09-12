import { httpStatusCodes } from "./http-status-code.js";

// we want to build a custom error class: HttpError
export class HttpError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "HttpError";
    this.statusCode = statusCode;
  }
}


// examples of custom errors inherited from HttpError
// the advantage is to pre-define the statusCode and have a default generic message
export class NotFoundError extends HttpError {
  constructor(message = "Resource not found") {
    super(message, httpStatusCodes.NOT_FOUND);
  }
}

export class BadRequestError extends HttpError {
  constructor(message = "Bad request") {
    super(message, httpStatusCodes.BAD_REQUEST);
  }
}

export class ConflictError extends HttpError {
  constructor(message = "Conflict") {
    super(message, httpStatusCodes.CONFLICT);
  }
}

export class ForbiddenError extends HttpError {
  constructor(message = "Forbidden") {
    super(message, httpStatusCodes.FORBIDDEN);
  }
}
export class UnauthorizedError extends HttpError {
  constructor(message = "Unauthorized") {
    super(message, httpStatusCodes.UNAUTHORIZED);
  }
}

export class InternalServerError extends HttpError {
  constructor(message = "Internal server error") {
    super(message, httpStatusCodes.INTERNAL_SERVER_ERROR);
  }
}

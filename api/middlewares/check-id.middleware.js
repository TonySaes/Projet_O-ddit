import { HttpError } from "../utils/errors.js";
import { httpStatusCodes } from "../utils/http-status-code.js";

export function checkId(req, res, next) {
  const id = parseInt(req.params.id, 10);

  if (id <= 0 || isNaN(id)) {
    throw new HttpError(httpStatusCodes.BAD_REQUEST, "ID invalid");
  }
  req.params.id = id;
  next();
}

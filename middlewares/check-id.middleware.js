import HttpError from "../utils/errors.js";
import httpStatusCodes from "../utils/http-status-code.js";

export default function checkId(req, res, next) {
  const id = parseInt(req.params.id, 10);

  if (id <= 0 || isNaN(id)) {
    throw new HttpError(httpStatusCodes.BAD_REQUEST, "ID invalide");
  }
  req.params.id = id;
  next();
}

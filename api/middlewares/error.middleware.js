import httpStatusCodes from "../../utils/http-status-code.js";

export default function errorHandler(err, _req, res, _next) {
  console.error(err);
  if (err.isJoi) {
    return res.status(httpStatusCodes.BAD_REQUEST).json({ error: "Erreur de validation", details: err.message });
  }
  if (err.statusCode === httpStatusCodes.BAD_REQUEST) {
    return res.status(httpStatusCodes.BAD_REQUEST).json({ error: "HttpError", details: err.message });
  }
  if (err.statusCode === httpStatusCodes.NOT_FOUND) {
    return res.status(httpStatusCodes.NOT_FOUND).json({ error: "HttpError", details: err.message });
  }
  res.status(httpStatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Erreur 500 : Erreur interne du serveur" });
};

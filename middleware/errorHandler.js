const logger = require("../config/logger");

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  logger.error(
    {
      err,
      method: req.method,
      url: req.originalUrl,
      statusCode,
    },
    err.message
  );

  const titles = {
    400: "Validation Error",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not Found",
    500: "Server Error",
  };

  res.status(statusCode).json({
    title: titles[statusCode] || "Server Error",
    message: err.message,
    ...(process.env.NODE_ENV !== "production" && { stackTrace: err.stack }),
  });
};

module.exports = errorHandler;
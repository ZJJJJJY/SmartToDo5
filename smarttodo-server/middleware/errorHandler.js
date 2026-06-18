/**
 * Global error handler.
 */
function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.name === "SequelizeUniqueConstraintError") {
    return res.status(409).json({
      code: 409,
      message: "数据已存在",
    });
  }

  if (err.name === "SequelizeValidationError") {
    return res.status(400).json({
      code: 400,
      message: err.errors[0]?.message || "数据校验失败",
    });
  }

  const statusCode = err.statusCode || 500;
  const message = statusCode === 500 ? "服务器内部错误" : err.message;

  return res.status(statusCode).json({
    code: statusCode,
    message,
  });
}

module.exports = errorHandler;

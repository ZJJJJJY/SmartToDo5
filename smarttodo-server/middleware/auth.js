/**
 * JWT authentication middleware.
 */
const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");

function auth(req, res, next) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      throw new AppError("缺少 Token，请先登录", 401);
    }

    const token = authorization.split(" ")[1];
    if (!token) {
      throw new AppError("Token 格式错误", 401);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {
      id: decoded.id,
      username: decoded.username,
    };

    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return next(new AppError("Token 已过期，请重新登录", 401));
    }

    if (err.name === "JsonWebTokenError") {
      return next(new AppError("Token 无效", 401));
    }

    return next(err);
  }
}

module.exports = auth;

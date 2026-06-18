/**
 * Authentication controller.
 */
const AuthService = require("../services/AuthService");
const AppError = require("../utils/AppError");
const { success } = require("../utils/response");

class AuthController {
  static async register(req, res, next) {
    try {
      const { username, password, nickname } = req.body;

      if (!username || !password) {
        throw new AppError("用户名和密码不能为空", 400);
      }

      if (password.length < 6) {
        throw new AppError("密码长度不能少于 6 位", 400);
      }

      const user = await AuthService.register({
        username: username.trim(),
        password,
        nickname,
      });

      return success(res, user, "注册成功", 201);
    } catch (err) {
      return next(err);
    }
  }

  static async login(req, res, next) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        throw new AppError("用户名和密码不能为空", 400);
      }

      const data = await AuthService.login({
        username: username.trim(),
        password,
      });

      return success(res, data, "登录成功");
    } catch (err) {
      return next(err);
    }
  }

  static async getProfile(req, res, next) {
    try {
      const user = await AuthService.getProfile(req.user.id);
      return success(res, user, "获取成功");
    } catch (err) {
      return next(err);
    }
  }

  static async updateProfile(req, res, next) {
    try {
      const user = await AuthService.updateProfile(req.user.id, req.body);
      return success(res, user, "修改成功");
    } catch (err) {
      return next(err);
    }
  }
}

module.exports = AuthController;

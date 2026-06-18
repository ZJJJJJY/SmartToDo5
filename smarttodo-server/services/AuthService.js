/**
 * Authentication business logic.
 */
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserDAO = require("../dao/UserDAO");
const AppError = require("../utils/AppError");

class AuthService {
  static sanitizeUser(user) {
    const data = user.toJSON ? user.toJSON() : { ...user };
    delete data.password;
    return data;
  }

  static async register({ username, password, nickname }) {
    const existingUser = await UserDAO.findByUsername(username);
    if (existingUser) {
      throw new AppError("用户名已被占用", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await UserDAO.create({
      username,
      password: hashedPassword,
      nickname: nickname || username,
    });

    return this.sanitizeUser(user);
  }

  static async login({ username, password }) {
    const user = await UserDAO.findByUsername(username);
    if (!user) {
      throw new AppError("用户名不存在", 404);
    }

    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
      throw new AppError("密码错误", 401);
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
      },
    );

    return {
      token,
      user: this.sanitizeUser(user),
    };
  }

  static async getProfile(userId) {
    const user = await UserDAO.findById(userId);
    if (!user) {
      throw new AppError("用户不存在", 404);
    }

    return this.sanitizeUser(user);
  }

  static async updateProfile(userId, data) {
    const allowedData = {};

    if (data.nickname !== undefined) {
      allowedData.nickname = data.nickname;
    }

    if (data.avatar !== undefined) {
      allowedData.avatar = data.avatar;
    }

    if (data.password) {
      allowedData.password = await bcrypt.hash(data.password, 10);
    }

    const user = await UserDAO.update(userId, allowedData);
    if (!user) {
      throw new AppError("用户不存在", 404);
    }

    return this.sanitizeUser(user);
  }
}

module.exports = AuthService;

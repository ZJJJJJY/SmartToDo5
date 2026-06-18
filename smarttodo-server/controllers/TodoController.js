/**
 * Todo controller.
 */
const TodoService = require("../services/TodoService");
const AppError = require("../utils/AppError");
const { success } = require("../utils/response");

class TodoController {
  static async list(req, res, next) {
    try {
      const todos = await TodoService.list(req.user.id, req.query);
      return success(res, todos, "查询成功");
    } catch (err) {
      return next(err);
    }
  }

  static async create(req, res, next) {
    try {
      const { title, priority, deadline } = req.body;

      if (!title || !title.trim()) {
        throw new AppError("任务标题不能为空", 400);
      }

      if (priority !== undefined && ![1, 2, 3].includes(Number(priority))) {
        throw new AppError("priority 只能是 1、2 或 3", 400);
      }

      const todo = await TodoService.create(req.user.id, {
        title,
        priority: priority === undefined ? 2 : Number(priority),
        deadline,
      });

      return success(res, todo, "创建成功", 201);
    } catch (err) {
      return next(err);
    }
  }

  static async update(req, res, next) {
    try {
      const { title, priority, completed } = req.body;

      if (title !== undefined && !title.trim()) {
        throw new AppError("任务标题不能为空", 400);
      }

      if (priority !== undefined && ![1, 2, 3].includes(Number(priority))) {
        throw new AppError("priority 只能是 1、2 或 3", 400);
      }

      if (completed !== undefined && typeof completed !== "boolean") {
        throw new AppError("completed 必须是布尔值", 400);
      }

      const todo = await TodoService.update(req.params.id, req.user.id, {
        ...req.body,
        priority: priority === undefined ? undefined : Number(priority),
      });

      return success(res, todo, "修改成功");
    } catch (err) {
      return next(err);
    }
  }

  static async delete(req, res, next) {
    try {
      await TodoService.delete(req.params.id, req.user.id);
      return success(res, null, "删除成功");
    } catch (err) {
      return next(err);
    }
  }

  static async toggle(req, res, next) {
    try {
      const todo = await TodoService.toggle(req.params.id, req.user.id);
      return success(res, todo, "状态切换成功");
    } catch (err) {
      return next(err);
    }
  }
}

module.exports = TodoController;

/**
 * Todo business logic.
 */
const TodoDAO = require("../dao/TodoDAO");
const AppError = require("../utils/AppError");

class TodoService {
  static checkOverdue(todos) {
    const now = new Date();

    return todos.map((todo) => {
      const data = todo.toJSON ? todo.toJSON() : { ...todo };

      return {
        ...data,
        isOverdue: Boolean(
          !data.completed && data.deadline && new Date(data.deadline) < now,
        ),
      };
    });
  }

  static buildListOptions(status, sort) {
    const options = {};

    if (status === "active") {
      options.completed = false;
    } else if (status === "completed") {
      options.completed = true;
    } else if (status && status !== "all") {
      throw new AppError("status 参数无效", 400);
    }

    const orderMap = {
      priority: [["priority", "ASC"]],
      deadline: [["deadline", "ASC"]],
      createdAt: [["createdAt", "DESC"]],
    };

    if (sort) {
      if (!orderMap[sort]) {
        throw new AppError("sort 参数无效", 400);
      }

      options.order = orderMap[sort];
    }

    return options;
  }

  static async list(userId, query) {
    const options = this.buildListOptions(query.status, query.sort);
    const todos = await TodoDAO.findByUser(userId, options);
    return this.checkOverdue(todos);
  }

  static async create(userId, data) {
    return TodoDAO.create({
      userId,
      title: data.title.trim(),
      completed: false,
      priority: data.priority ?? 2,
      deadline: data.deadline || null,
    });
  }

  static async getOwnedTodo(id, userId) {
    const todo = await TodoDAO.findById(id);
    if (!todo) {
      throw new AppError("任务不存在", 404);
    }

    if (todo.userId !== userId) {
      throw new AppError("无权操作他人的任务", 403);
    }

    return todo;
  }

  static async update(id, userId, data) {
    await this.getOwnedTodo(id, userId);

    const allowedData = {};

    if (data.title !== undefined) {
      allowedData.title = data.title.trim();
    }

    if (data.priority !== undefined) {
      allowedData.priority = data.priority;
    }

    if (data.deadline !== undefined) {
      allowedData.deadline = data.deadline || null;
    }

    if (data.completed !== undefined) {
      allowedData.completed = data.completed;
    }

    return TodoDAO.update(id, allowedData);
  }

  static async delete(id, userId) {
    await this.getOwnedTodo(id, userId);
    await TodoDAO.delete(id);
  }

  static async toggle(id, userId) {
    const todo = await this.getOwnedTodo(id, userId);

    return TodoDAO.update(id, {
      completed: !todo.completed,
    });
  }
}

module.exports = TodoService;

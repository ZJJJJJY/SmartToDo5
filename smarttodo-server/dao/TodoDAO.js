/**
 * Todo data access layer.
 */
const { Todo } = require("../models");

class TodoDAO {
  /**
   * Find todos owned by a user.
   * @param {number} userId
   * @param {object} options
   * @returns {Promise<Todo[]>}
   */
  static async findByUser(userId, options = {}) {
    const where = { userId };

    if (options.completed !== undefined) {
      where.completed = options.completed;
    }

    return Todo.findAll({
      where,
      order: options.order || [["createdAt", "DESC"]],
    });
  }

  /**
   * Find a todo by primary key.
   * @param {string} id
   * @returns {Promise<Todo|null>}
   */
  static async findById(id) {
    return Todo.findByPk(id);
  }

  /**
   * Create a todo.
   * @param {object} data
   * @returns {Promise<Todo>}
   */
  static async create(data) {
    return Todo.create(data);
  }

  /**
   * Update a todo.
   * @param {string} id
   * @param {object} data
   * @returns {Promise<Todo|null>}
   */
  static async update(id, data) {
    const todo = await Todo.findByPk(id);
    if (!todo) {
      return null;
    }

    return todo.update(data);
  }

  /**
   * Delete a todo.
   * @param {string} id
   * @returns {Promise<boolean>}
   */
  static async delete(id) {
    const count = await Todo.destroy({
      where: { id },
    });

    return count > 0;
  }
}

module.exports = TodoDAO;

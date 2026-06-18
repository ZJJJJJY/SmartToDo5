/**
 * User data access layer.
 */
const { User } = require("../models");

class UserDAO {
  /**
   * Find a user by username.
   * @param {string} username
   * @returns {Promise<User|null>}
   */
  static async findByUsername(username) {
    return User.findOne({
      where: { username },
    });
  }

  /**
   * Find a user by primary key.
   * @param {number} id
   * @returns {Promise<User|null>}
   */
  static async findById(id) {
    return User.findByPk(id);
  }

  /**
   * Create a user.
   * @param {object} data
   * @returns {Promise<User>}
   */
  static async create(data) {
    return User.create(data);
  }

  /**
   * Update a user.
   * @param {number} id
   * @param {object} data
   * @returns {Promise<User|null>}
   */
  static async update(id, data) {
    const user = await User.findByPk(id);
    if (!user) {
      return null;
    }

    return user.update(data);
  }
}

module.exports = UserDAO;

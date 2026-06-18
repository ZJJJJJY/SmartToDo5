/**
 * Model exports and associations.
 */
const sequelize = require("../config/db");
const User = require("./User");
const Todo = require("./Todo");

User.hasMany(Todo, {
  foreignKey: "userId",
  as: "todos",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Todo.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

module.exports = {
  sequelize,
  User,
  Todo,
};

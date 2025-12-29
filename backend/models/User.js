'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // define association here
      User.hasMany(models.Ticket, { foreignKey: 'userId' });
    }
  }
  User.init({
    name: DataTypes.STRING,
    role: DataTypes.STRING,
    status: DataTypes.STRING,
    phone: DataTypes.STRING,
    telegramId: DataTypes.STRING,
    lastLogin: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};
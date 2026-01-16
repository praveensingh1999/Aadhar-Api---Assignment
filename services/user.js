const User = require("../models/user.model");

exports.getUsers = (cb) => {
  User.getAllUsers(cb);
};
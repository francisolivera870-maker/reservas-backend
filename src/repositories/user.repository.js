const User = require("../models/user.model");

const create = (data) => User.create(data);
const findByEmail = (email) => User.findOne({ email }).select("+password");
const findByVerificationToken = (token) =>
  User.findOne({ verificationToken: token });
const markVerified = (id) =>
  User.findByIdAndUpdate(
    id,
    { $set: { isVerified: true }, $unset: { verificationToken: 1 } },
    { new: true }
  );

module.exports = { create, findByEmail, findByVerificationToken, markVerified };
import User from "./user.schema.js";

export const createUser = (data) => User.create(data);

export const findUserByEmail = (email) => User.findOne({ email });

export const findUserWithPassword = (email) => User.findOne({ email }).select("+password");

export const findUserById = (id) => User.findById(id);

export const updateUser = (id, data) =>
  User.findByIdAndUpdate(id, data, { new: true, runValidators: true });

export const revokeUserSessions = (id) =>
  User.findByIdAndUpdate(id, { $inc: { tokenVersion: 1 } });

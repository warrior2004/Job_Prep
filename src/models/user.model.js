const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Name is required for creating an accounnt"],
  },

  email: {
    type: String,
    required: [true, "Email is required for creating user"],
    unique: [true, "Email already exist"],
  },
  password: {
    type: String,
    required: [true, "Password is required for creating an account"],
    minlength: [6, "Password shoud be more than 6 characters"],
    select: false,
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;

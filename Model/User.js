const mongoose = require("mongoose");

const userScema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
    minLength: 5,
  },
});

const User = mongoose.model("user", userScema);

module.exports = User;

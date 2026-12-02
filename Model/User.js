const mongoose = require("mongoose");
const { isEmail } = require("validator");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    validate: [isEmail, "Please provide a valid email address"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minLength: [5, "Password must be at least 5 characters long"],
  },
});

//Mongoose middleware to run after saving a new user
userSchema.post("save", function (doc) {
  console.log("New user was created and saved", doc);
});

//Mongoose middleware to run before saving a new user
userSchema.pre("save", function (next) {
  console.log("User about to be created and saved", this);
});

const User = mongoose.model("user", userSchema);

module.exports = User;

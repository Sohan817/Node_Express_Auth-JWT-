const User = require("../Model/User");
const handleError = require("./handleError");
const createToken = require("./createToken");
const getSignUp = (req, res) => {
  res.render("signup");
};

const getLogin = (req, res) => {
  res.render("login");
};

const postSignUp = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.create({ email, password });
    const token = createToken(user._id);
    res.cookie("jwt", token, {
      httpOnly: true,
      maxAge: 3 * 24 * 60 * 60 * 1000,
    });
    res.status(201).json({ user: user._id });
  } catch (err) {
    console.log(err.name, err.code, err.message);
    const errors = handleError(err);
    res.status(400).json(errors);
  }
};

const postLogin = async (req, res) => {
  const { email, password } = req.body;
};

module.exports = { getSignUp, postSignUp, getLogin, postLogin };

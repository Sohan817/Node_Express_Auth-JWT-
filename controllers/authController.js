const User = require("../Model/User");
const handleError = require("./handleError");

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
    res.status(201).json(user);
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

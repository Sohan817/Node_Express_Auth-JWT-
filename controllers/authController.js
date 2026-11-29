const User = require("../Model/User");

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
    res.status(201).send(err);
  }
};

const postLogin = (req, res) => {
  const { email, password } = req.body;
};

module.exports = { getSignUp, postSignUp, getLogin, postLogin };

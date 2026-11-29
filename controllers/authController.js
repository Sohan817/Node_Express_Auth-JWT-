const getSignUp = (req, res) => {
  res.render("signup");
};

const postSignUp = (req, res) => {
  res.render("signup");
};

const getLogin = (req, res) => {
  res.render("login");
};

const postLogin = (req, res) => {
  res.render("login");
};

module.exports = { getSignUp, postSignUp, getLogin, postLogin };

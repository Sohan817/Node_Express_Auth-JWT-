const getSignUp = (req, res) => {
  res.render("signup");
};

const getLogin = (req, res) => {
  res.render("login");
};
const postSignUp = (req, res) => {
  const data = req.body;
  console.log(data);
  res.json(data);
};

const postLogin = (req, res) => {
  const { email, password } = req.body;
  res.json(data);
};

module.exports = { getSignUp, postSignUp, getLogin, postLogin };

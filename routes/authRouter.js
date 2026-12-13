const express = require("express");

const router = express.Router();

const {
  getSignUp,
  postSignUp,
  getLogin,
  postLogin,
  getLogout,
} = require("../controllers/authController");

router.get("/signup", getSignUp);
router.post("/signup", postSignUp);
router.get("/login", getLogin);
router.post("/login", postLogin);
router.get("/logout", getLogout);

module.exports = router;

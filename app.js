const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv").config();
const cookieParser = require("cookie-parser");

const app = express();
const authRoutes = require("./routes/authRouter");

// middleware
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// view engine
app.set("view engine", "ejs");

// database connection
const dbURI = process.env.MONGO_URL;
mongoose
  .connect(dbURI)
  .then(() =>
    app.listen(3000, () => {
      console.log("Server listening at port 3000");
    }),
  )
  .catch((err) => console.log(err));

// routes
app.get("/", (req, res) => res.render("home"));
app.get("/smoothies", (req, res) => res.render("smoothies"));
app.use(authRoutes);

app.get("/set-cookie", (req, res) => {
  //res.setHeader("Set-Cookie", "newUser= true");
  // res.cookie("newUser", false, { maxAge: 1000 * 60 * 60 * 24, secured: true });
  res.cookie("newUser", false, { maxAge: 1000 * 60 * 60 * 24 });
  res.cookie("isEmployee", true, {
    maxAge: 1000 * 60 * 60 * 24,
    httpOnly: true,
  });
  res.send("You got the cookie!");
});

app.get("/get-cookie", (req, res) => {
  const newUser = req.cookies.newUser;
  const isEmployee = req.cookies.isEmployee;
  res.send(`newUser: ${newUser}, isEmployee: ${isEmployee}`);
});

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv").config();
const cookieParser = require("cookie-parser");
const { authMiddleware, currentUser } = require("./middleware/authMiddleware");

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
app.get("*", currentUser);
app.get("/", (req, res) => res.render("home"));
app.get("/smoothies", authMiddleware, (req, res) => res.render("smoothies"));
app.use(authRoutes);

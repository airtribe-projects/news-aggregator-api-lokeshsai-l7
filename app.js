require("dotenv").config();

const express = require("express");
const usersRoute = require("./routes/usersRoute");
const newsRoute = require("./routes/newsRoute");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//routes

app.use("/api/v1/users", usersRoute);
app.use("/api/v1/news", newsRoute);

module.exports = app;

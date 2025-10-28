// server.js
require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("DB connected");
    app.listen(process.env.PORT, (error) => {
      if (error) return console.log("Error starting server:", error);
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => console.error("DB connection error:", error));

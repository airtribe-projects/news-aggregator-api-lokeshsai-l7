const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const userSchema = new Schema({
  name: {
    type: "String",
    required: true,
    trim: true,
  },
  email: {
    type: "String",
    unique: true,
    required: true,
    lowercase: true,
    trim: true,
    match: [
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Please enter a valid email address.",
    ],
  },
  password: {
    type: "String",
    required: true,
    trim: true,
    minLength: 12,
  },
  preferences: {
    type: ["String"],
    default: ["movies", "comics"],
  },
});

module.exports = model("users", userSchema);

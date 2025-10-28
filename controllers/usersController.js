const usersModel = require("../models/usersModel");

const findUserByEmail = async (email) => {
  try {
    const dbUser = await usersModel.findOne({ email });
    return dbUser;
  } catch (error) {
    console.error(error);
    return { error };
  }
};

const createUser = async (user) => {
  try {
    const dbUser = await usersModel.create(user);
    return dbUser;
  } catch (error) {
    console.error(error);
    return { error };
  }
};

const getPreferences = async (id) => {
  try {
    const dbUser = await usersModel.findById(id);
    return dbUser.preferences;
  } catch (error) {
    console.error(error);
    return error;
  }
};

const updatePreferences = async (id, preferences) => {
  try {
    const updatedUser = await usersModel.findByIdAndUpdate(id, {
      preferences: preferences,
    });
    return updatedUser;
  } catch (error) {
    console.error(error);
    return error;
  }
};

module.exports = {
  createUser,
  findUserByEmail,
  getPreferences,
  updatePreferences,
};

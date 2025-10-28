const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const {
  createUser,
  findUserByEmail,
  getPreferences,
  updatePreferences,
} = require("../controllers/usersController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/signup", async (request, response) => {
  const { name, email, password, preferences } = request.body;
  if (email === undefined || name === undefined || password === undefined) {
    return response.status(400).send({ message: "Missing required fields" });
  }
  const isUserAlreadyExists = await findUserByEmail(email);
  if (isUserAlreadyExists) {
    return response.status(409).send({ message: "User already exists" });
  }
  const saltRounds = parseInt(process.env.SALT_ROUNDS, 10);
  const hashedPassword = bcrypt.hashSync(password, saltRounds);
  try {
    const dbUser = await createUser({
      name,
      email,
      password: hashedPassword,
      preferences,
    });
    return response.status(200).send({ dbUser });
  } catch (error) {
    return response.status(500).send({ message: error });
  }
});

router.post("/login", async (request, response) => {
  const { email, password } = request.body;
  const userDetails = await findUserByEmail(email);
  if (userDetails) {
    const isPasswordValid = bcrypt.compareSync(password, userDetails.password);
    if (isPasswordValid) {
      const payload = {
        id: userDetails._id,
        name: userDetails.name,
        email: userDetails.email,
        preferences: userDetails.preferences,
      };
      const token = jwt.sign(payload, process.env.PRIVATE_KEY, {
        expiresIn: "1h",
      });
      return response.status(200).send({ token });
    } else {
      return response.status(401).send({ message: "Invalid Password" });
    }
  } else {
    return response.status(422).send({ message: "Invalid Email" });
  }
});

router.use(authMiddleware);

router.get("/preferences", async (request, response) => {
  const { id } = request.user;
  try {
    const preferences = await getPreferences(id);
    return response.status(200).send({ preferences });
  } catch (error) {
    return response.status(500).send({ message: error });
  }
});

router.put("/preferences", async (request, response) => {
  const { id } = request.user;
  const { preferences } = request.body;
  try {
    await updatePreferences(id, preferences);
    return response.status(200).send({ message: "Updated preferences" });
  } catch (error) {
    return response.status(500).send({ message: error });
  }
});

module.exports = router;

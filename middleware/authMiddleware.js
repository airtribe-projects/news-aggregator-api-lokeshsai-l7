const jwt = require("jsonwebtoken");

const validateUser = (request, response, next) => {
  const headers = request.headers || {};
  const token = headers.authorization.split(" ")[1];

  if (!token) {
    response.status(401).send({ message: "Unauthorized user" });
  }

  const decodedToken = jwt.verify(token, process.env.PRIVATE_KEY);
  if (!decodedToken) {
    response.status(401).send({ message: "Invalid token" });
  }
  request.user = decodedToken;

  next();
};

module.exports = validateUser;

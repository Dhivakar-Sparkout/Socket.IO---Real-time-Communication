const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/env");

module.exports = function (socket, next) {
  try {
    const token = socket.handshake.auth.token;
    if (!token) throw new Error("No token");

    socket.data.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    next(new Error("Authentication failed"));
  }
};

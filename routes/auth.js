const express = require("express");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/env");

const router = express.Router();

router.post("/login", (req, res) => {
  const { username, userId } = req.body;
  if (!username || !userId) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const token = jwt.sign({ username, userId }, JWT_SECRET, { expiresIn: "8h" });
  res.json({ token });
});

module.exports = router;
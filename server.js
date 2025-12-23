const express = require("express");
const http = require("http");
const cors = require("cors");
const initSocket = require("./config/socket");
const authRoutes = require("./routes/auth");
const { PORT } = require("./config/env");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);

const server = http.createServer(app);
initSocket(server);

server.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);

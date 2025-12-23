const { Server } = require("socket.io");
const socketAuth = require("../middleware/socketAuth");
const handlers = require("../sockets/handlers");

function initSocket(server) {
  const io = new Server(server, { cors: { origin: "*" } });

  io.use(socketAuth);


  io.on("connection", (socket) => handlers(io, socket));

  console.log("Socket.IO ready");
  return io;
}

module.exports = initSocket;
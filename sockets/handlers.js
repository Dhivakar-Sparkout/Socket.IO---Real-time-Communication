const users = require("../services/userStore");

module.exports = (io, socket) => {
  const { userId, username } = socket.data.user;

  // Register user
  users.add(userId, username, socket.id);
  io.emit("presence:online", users.list());

  socket.emit("connected", { userId, username });

  // Join room
  socket.on("joinRoom", ({ room }) => {
    socket.join(room);
    io.to(room).emit("room:notice", `${username} joined ${room}`);
  });

  // Room message 
  socket.on("room:message", ({ room, text }) => {
    io.to(room).emit("room:message", {
      room,
      text,
      from: {
        userId,
        username
      }
    });
  });

  // Private message
  socket.on("private:message", ({ toUserId, text }) => {
    const targetSocketId = users.getSocket(toUserId);
    if (!targetSocketId) {
      return socket.emit("errorMessage", "User offline");
    }

    io.to(targetSocketId).emit("private:message", {
      from: {
        userId,
        username
      },
      text
    });
  });

  // Disconnect
  socket.on("disconnect", () => {
    users.removeBySocket(socket.id);
    io.emit("presence:online", users.list());
  });
};

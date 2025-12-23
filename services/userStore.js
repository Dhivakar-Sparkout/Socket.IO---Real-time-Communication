const users = new Map();

module.exports = {
  add(userId, username, socketId) {
    users.set(userId, { userId, username, socketId });
  },
  removeBySocket(socketId) {
    for (const [id, user] of users) {
      if (user.socketId === socketId) users.delete(id);
    }
  },
  getSocket(userId) {
    return users.get(userId)?.socketId;
  },
  list() {
    return [...users.values()];
  }
};

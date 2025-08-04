const express = require('express');
const http = require('http');
const socketIO = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

// ✅ This serves the public folder (important!)
app.use(express.static('public'));

io.on('connection', (socket) => {
  socket.on('join', (room) => {
    socket.join(room);
    socket.to(room).emit('user-joined');
  });

  socket.on('signal', (data) => {
    socket.to(data.room).emit('signal', data.signal);
  });

  socket.on('leave', (room) => {
    socket.leave(room);
  });
});

// ✅ Use Render's port
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

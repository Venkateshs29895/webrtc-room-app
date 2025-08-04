const express = require('express');
const http = require('http');
const socketIO = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

app.use(express.static('public'));

io.on('connection', (socket) => {
  socket.on('join', (room) => {
    socket.join(room);
    socket.to(room).emit('user-joined');
  });

  socket.on('signal', (data) => {
    socket.to(data.room).emit('signal', data.signal);
  });
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});

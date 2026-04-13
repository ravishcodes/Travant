const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: 'http://localhost:3000', methods: ['GET', 'POST'] }
});

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/rides', require('./routes/rides'));
app.use('/api/user', require('./routes/user'));
app.use('/api/chat', require('./routes/chat'));

io.on('connection', (socket) => {
  socket.on('join_room', (roomId) => socket.join(roomId));
  socket.on('send_message', (data) => io.to(data.room).emit('receive_message', data));
  socket.on('ride_approved', (data) => io.to(data.userId).emit('ride_status_update', data));
});

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/travant')
  .then(() => console.log('MongoDB connected to travant db'))
  .catch(err => console.log('MongoDB error:', err));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Travant server on http://localhost:${PORT}`));

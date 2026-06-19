// 1. Sabse pehle environment variables load karo
import * as dotenv from 'dotenv';
dotenv.config();

// 2. Phir core Node modules import karo
import http from 'http';
import { Server } from 'socket.io';

// 3. Sabse aakhir mein apna Express app import karo! 
// (Yahi sequence error theek karega)
import app from './app';

const PORT = process.env.PORT || 5000;

// HTTP Server banana
const server = http.createServer(app);

// Socket.io Setup
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log(`🟢 New Client Connected: ${socket.id}`);

  socket.on('guest_placed_order', (orderData) => {
    console.log("🔔 New Live Notification Received:", orderData);
    io.emit('manager_receive_order', orderData);
  });

  socket.on('disconnect', () => {
    console.log(`🔴 Client Disconnected: ${socket.id}`);
  });
});

// App ki jagah Server ko listen karwana hai
server.listen(PORT, () => {
  console.log(`⚡ Server securely executing on port: ${PORT}`);
  console.log(`🔌 WebSockets Live Hub is Active`);
});
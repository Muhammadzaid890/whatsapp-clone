const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Public folder serve karna (frontend)
app.use(express.static(path.join(__dirname, "public")));

// Messages ko memory me store karne ke liye
let messages = [];

// Jab client connect ho
io.on("connection", (socket) => {
  console.log("✅ User connected");

  // Purane messages bhejna
  socket.emit("messages", messages);

  // Jab naya message aaye
  socket.on("chat message", (msg) => {
    messages.push(msg); // { text, user }
    io.emit("chat message", msg); // sabko bhej do
  });

  // Jab disconnect ho
  socket.on("disconnect", () => {
    console.log("❌ User disconnected");
  });
});

// Server run karo
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
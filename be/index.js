import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

let message = [];

io.on("connection", (socket) => {
  console.log("user connected", socket.id);

  socket.on("send_message", (data) => {
    console.log("message received", data);
    message.push(data);

    io.emit("new_message", data);
  });

  socket.emit("chat_history", message);
});

app.get("/", (req, res) => {
  res.send("Backend for socket IO!");
});

server.listen(3000, () => {
  console.log("server is running on port 3000");
  console.log("local: http://localhost:3000");
});

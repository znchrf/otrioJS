const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {console.log("server running")})


io.on("connection", (socket) => {
    console.log("a client has connected: ", socket.id);
    socket.on("hello", (text) =>{
        console.log("received: ", text);
        io.emit("hello", text);
    });

    socket.on("disconnect", (text) => {
        console.log("a client disconnected: ", socket.id);
    });
});
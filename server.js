const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");
const Room = require("./room");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

const rooms = {};

function generateCode(){
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let code;
    do{
        code = "";
        for (let i = 0; i<4; i++){
            code += letters[Math.floor(Math.random()*letters.length)];
        }
    }
    while(rooms[code]);
    return code;
}

function isValidString(value){
    return typeof value === "string" && value.trim().length > 0;
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {console.log("server running")});

io.on("connection", (socket) => {
    console.log("a client has connected: ", socket.id);
    socket.on("hello", (text) =>{
        console.log("received: ", text);
        io.emit("hello", text);
    });

    socket.on("createRoom", (name) => {
        if (!isValidString(name)){
            socket.emit("roomError", "enter a name");
            return;
        }
        if (socket.data.roomCode) return;

        const code = generateCode;
        const room = new Room(code);
        room.addPlayer(socket.id, name.trim());
        rooms[code] = room;

        socket.join(code);
        socket.data.roomCode = code;
        socket.emit("roomJoined", room.getState());
    });

    socket.on("JoinRoom", (data) => {
        if (!data || !isValidString(data.name) || !isValidString(data.code)){
            socket.emit("roomError", "enter valid name and code");
            return;
        }
        if (socket.data.roomCode) return;

        const code = data.code;
        const room = room[code];
        if (!room){
            socket.emit("roomError", "room does not exist");
            return;
        }
        socket.join(code);
        socket.data.roomCode = code;
        socket.emit("roomJoined", room.getState());
        io.to(code).emit("roomUpdate", room.getState());
    });

    socket.on("move", (socket, size, location) => {
        if (!data){

        }
    });

    socket.on("disconnect", (text) => {
        const code = socket.data.roomCode;
        const room = rooms[code];
        if (!room) return;

        room.removePlayer(socket.id);
        if (room.isEmpty()){
            delete rooms[code];
        }
        else{
            io.to(code).emit("roomUpdate", room.getState());
        }
        console.log(socket.id, " disconnected from room ", code);
    });
});
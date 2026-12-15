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

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {console.log("server running")});

function isValidString(str){
    return typeof str === "string" && str.trim().length > 0;
}
function generateCode(){
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let code;
    do{
        code = "";
        for (let index = 0; index < 4; index++) {
            code += letters[Math.floor(Math.random() * letters.length)];
        }
    }
    while(rooms[code]);
    return code;
} // returns a string containing a 4 letter code

io.on("connection", (socket) => {
    console.log("a client has connected: ", socket.id);
    socket.on("createRoom", (name) => {
        if (!isValidString(name)){
            socket.emit("roomError", "enter a valid name");
            return;
        }
        const code = generateCode();
        const room = new Room(code);
        rooms[code] = room;
        room.addPlayer(socket.id, name.trim());
        socket.join(code);
        socket.data.roomCode = code;
        socket.emit("roomJoined", room.getState());
    });
    socket.on("joinRoom", (data) => {
        if (!data || !isValidString(data.name) || !isValidString(data.code)){
            socket.emit("roomError", "enter a valid name and code");
            return;
        }
        if (socket.data.roomCode){
            socket.emit("roomError", "already in a room");
            return;
        }
        const room = rooms[data.code];
        if (!rooms[data.code]){
            socket.emit("roomError", "room does not exist");
            return;
        }
        const error = room.addPlayer(socket.id, data.name);
        if (error){
            socket.emit("roomError", error);
            return;
        }
        socket.join(data.code);
        socket.data.roomCode = data.code;
        io.to(data.code).emit("roomJoined", room.getState()); 
    });
    socket.on("move", (data) => {
        
    });
    socket.on("disconnect", (text) => {
        const code = socket.data.roomCode;
        const room = rooms[code];
        if (!room){
            return;
        }
        room.removePlayer(socket.id);
        if (room.isEmpty()){
            delete rooms[code];
        }
        else{
            io.to(code).emit("roomUpdate", room.getState());
        }
        console.log(socket.id, "has disconnected from room", code);
    });
});
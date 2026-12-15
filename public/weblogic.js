const socket = io();

const $ = (id) => document.getElementById(id);

const nameBox = $("nameBox");
const codeBox = $("codeBox");
const gameListener = $("game");

$("gameSpace").classList.add("hidden");

gameListener.addEventListener("click", function (event){
    const circle = event.target;
    if(!circle.dataset.size) return;
    console.log("cell:", Number(circle.dataset.cell));
    console.log("size: ", circle.dataset.size);
})

socket.on("roomJoined", (data) => {
    $("lobby").classList.add("hidden");
    $("code").innerHTML = data.code;
    $("gameSpace").classList.remove("hidden");
    console.log("server relayed: ", data);
    
});

socket.on("roomError", (errMsg) => {
    $("lobbyError").innerHTML = errMsg;
});

$("createBtn").addEventListener("click", () => {
    const playerName = nameBox.value;
    console.log("clicked: " + playerName);
    socket.emit("createRoom", playerName);
    
});

$("joinBtn").addEventListener("click", () => {
    const playerName = nameBox.value;
    const roomCode = codeBox.value;
    console.log("clicked: " + playerName);
    socket.emit("joinRoom", {name: playerName, code: roomCode});
});
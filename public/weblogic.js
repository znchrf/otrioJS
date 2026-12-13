const socket = io();

const $ = (id) => document.getElementById(id);

const gameListener = $("game");
gameListener.addEventListener("click", function (event){
    const circle = event.target;
    if(!circle.dataset.size) return;
    console.log("cell:", Number(circle.dataset.cell));
    console.log("size: ", circle.dataset.size);
    socket.to(code).emit("move", );
})

socket.on("hello", (text) => {
    console.log("server relayed: ", text);
});

$("createBtn").addEventListener("click", () => {
    console.log("clicked");
    socket.emit("hello", "hi from " + socket.id);
});
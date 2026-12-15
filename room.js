const Player = require("./player");
const Square = require("./square");

class Room{
    constructor(code){
        this.code = code;
        this.players = [];
        this.colors = ["red", "green", "blue", "yellow"];
        this.availableColors = ["red", "green", "blue", "yellow"];
        const square1 = new Square();
        const square2 = new Square();
        const square3 = new Square();
        const square4 = new Square();
        const square5 = new Square();
        const square6 = new Square();
        const square7 = new Square();
        const square8 = new Square();
        const square9 = new Square();
        this.board = [[square1, square2, square3], [square4, square5, square6], [square7, square8, square9]];
    }

    addPlayer(id, name){
        if(this.players.length === 4){
            return "room is full";
        }
        if(this.players.some((p) => p.name === name)){
            return "name is taken";
        }

        this.players.push(new Player(name, id, this.availableColors[0]));
        this.availableColors.splice(0, 1);
        return null;
    }
    removePlayer(id){
        const player = this.players.find((p) => p.id === id);
        if (!player){
            return;
        }
        this.availableColors.push(player.getColor());
        this.players = this.players.filter((p) => p.id !== id);
    }

    isEmpty(){
        return this.players.length === 0;
    }

    getState(){
        return{
            code: this.code, players: this.players.map((p) => ({name: p.name})), board: this.board
        };
    }

}

module.exports = Room;
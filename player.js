class Player{
    constructor(name, id, color){
        this.name = name;
        this.id = id;
        this.color = color;
        this.availablePieces = {"small": 3, "medium": 3, "big": 3};
    }

    getColor(){
        return this.color;
    }
    move(size, location){
        if (location == "small"){
            this.availablePieces.small -= 1;
        }
        if (location == "medium"){
            this.availablePieces.medium -= 1;
        }
        if (location == "big"){
            this.availablePieces.big -= 1;
        }
    }
    hasAvailable(size){
        return this.availablePieces.size >= 1;
    }
}

module.exports = Player;
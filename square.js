class Square{
    constructor(){
        big = null;
        middle = null;
        small = null;
    }
    getBig(){
        return big;
    }
    setBig(color){
        big = color;
    }
    getMiddle(){
        return middle;
    }
    setMiddle(color){
        middle = color;
    }
    getSmall(){
        return small;
    }
    setSmall(color){
        small = color;
    }
}

module.exports = Square;
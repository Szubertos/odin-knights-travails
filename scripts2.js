const knightMoves = function(start, destination, moveHistory=[], shortest = 100) {
    //console.log(start);
    if (moveHistory.length>shortest) {
        return false;
    }

    let newMoveHistory = moveHistory.slice();
    newMoveHistory.push(start);
    if (destination[0]>7 || destination[0]<0 || destination[1]>7 || destination[0]<0) {
        throw Error;
    }

    if (start[0] == destination[0] && start[1] == destination[1]) {
        //console.log("found it");
        return newMoveHistory;
    }
    
    let possibleMoves = checkPossibleMoves(start);
    let avalibleMoves = checkDisabledMoves(newMoveHistory, possibleMoves);
    let moveHistories = [];
    for (let i=0; i<avalibleMoves.length; i++) {
        let move = avalibleMoves[i];
        let mh = knightMoves(move, destination, newMoveHistory, shortest);
        if (mh != false) {
            if (mh.length < shortest) {
                shortest = mh.length;
            }
        }

        if (mh.length>0) {
            moveHistories.push(mh);
        }
    }

    for (let i=0; i<moveHistories.length; i++) {
        //console.log(moveHistories[i].length);
        //console.log(shortest);
        if (moveHistories[i].length == shortest) {
            //console.log(moveHistories[i]);
            return moveHistories[i];
        }
    }
    return false;
}

const checkPossibleMoves = function(position) {
    let arr = [];
    if (position[0]+1<8 && position[1]+2<8) {
        let move = [position[0]+1, position[1]+2];
        arr.push(move);
    }
    if (position[0]+2<8 && position[1]+1<8) {
        let move = [position[0]+2, position[1]+1];
        arr.push(move);
    }
    if (position[0]+2<8 && position[1]-1>=0) {
        let move = [position[0]+2, position[1]-1];
        arr.push(move);
    }
    if (position[0]+1<8 && position[1]-2>=0) {
        let move = [position[0]+1, position[1]-2];
        arr.push(move);
    }
    if (position[0]-1>=0 && position[1]-2>=0) {
        let move = [position[0]-1, position[1]-2];
        arr.push(move);
    }
    if (position[0]-2>=0 && position[1]-1>=0) {
        let move = [position[0]-2, position[1]-1];
        arr.push(move);
    }
    if (position[0]-2>=0 && position[1]+1<8) {
        let move = [position[0]-2, position[1]+1];
        arr.push(move);
    }
    if (position[0]-1>=0 && position[1]+2<8) {
        let move = [position[0]-1, position[1]+2];
        arr.push(move);
    }
    return arr;
}

const checkDisabledMoves = function (moveHistory, possibleMoves) {
    let arr = [];
    for (let i=0; i<possibleMoves.length; i++) {
        let pass = true;
        for (let j=0; j<moveHistory.length; j++) {
            if (possibleMoves[i][0] == moveHistory[j][0] && possibleMoves[i][1] == moveHistory[j][1]) {
                pass = false;
            }
        }
        if (pass) {
            arr.push(possibleMoves[i]);
        }
    }
    return arr;
}

const testty = function (a, history=[]) {
    if (a>100) {
        return history;
    }
    history.push(a);
    let c = testty(a+2, history);
    //let d = testty(a, b*2, history);
    console.log(c);
    //console.log(d);
    return c;

}
console.log(knightMoves([0,0],[3,3]));
console.log("#####################################");
console.log(knightMoves([0,0],[1,1]));
console.log(knightMoves([3,3],[4,4]));
console.log(knightMoves([0,0],[7,7]));
const knightMoves = function(initialPosition, destination, moveHistory=[], shortestSolution = 100) {
    //console.log("----------------------------------------");
    //console.log(initialPosition);
    //console.log(moveHistory);
    //console.log("----------------------------------------");
    if (moveHistory.length > shortestSolution) {
        return [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
    }

    if (moveHistory.length > 100) {
        throw Error;
    }

    if (destination[0] < 0 || destination[0] > 7 || destination[1] < 0 || destination[1] >7) {
        throw Error;
    }

    //check if already at destination
    //add initialPosition to move history
    moveHistory.push(initialPosition);
    //if at destination return move history
    if (initialPosition[0] == destination[0] && initialPosition[1] == destination[1]) {
        console.log("FOUND IT");
        console.log(moveHistory);
        return moveHistory;
    }
    //check possible moves
    let avalibleMoves = checkPossibleMoves(initialPosition);
    let possibleMoves = checkDisabledMoves(moveHistory, avalibleMoves);


    //if one of possible moves is destination go there immidieatly
    //for (let i=0; i<possibleMoves.length; i++) {
    //    if (possibleMoves[i][0] == destination[0] && possibleMoves[i][1] == destination[1]) {
    //        return knightMoves(possibleMoves[i], destination, moveHistory);
    //    }
    //}
    //else go to all possible locations
    let allMoveHistories = [];
    for (let i=0; i<possibleMoves.length; i++) {
        allMoveHistories[i] = knightMoves(possibleMoves[i], destination, moveHistory, shortestSolution);
        console.log("--------------");
        if (shortestSolution > allMoveHistories[i].length) {
            shortestSolution = allMoveHistories[i].length;
        }
    }
    //collect move history for all possible locations
    //return the shortest one
    let maxLength = 100;
    for (let i=0; i<allMoveHistories.length; i++) {

        if (allMoveHistories[i].length < maxLength) {
            maxLength = allMoveHistories[i].length;
        }
    }
    for (let i=0; i<allMoveHistories.length; i++) {
        if (allMoveHistories[i].length == maxLength) {
            return allMoveHistories[i];
        }
    }
    return "failsafe";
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
//console.log(knightMoves([0, 0], [0, 0]));
//console.log(knightMoves([0, 0], [2, 1]));
console.log(knightMoves([1, 1], [5, 5]));
//console.log(knightMoves([6, 6], [7, 7]));
//console.log(knightMoves([0, 0], [8, 8]));
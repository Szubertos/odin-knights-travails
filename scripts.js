const knightMoves = function(initialPosition, destination, moveHistory=[]) {
    //console.log("START OF FUNCTION");
    //console.log(moveHistory);
    if (initialPosition[0] < 0 && initialPosition[0] > 7 && initialPosition[1] < 0 && initialPosition[1] > 7) {
        console.log("123");
        return moveHistory;
    }

    if (moveHistory.length > 70) {
        console.log("LIMIT");
        //console.log(moveHistory);
        return moveHistory;
    }

    moveHistory.push(initialPosition);

    if (initialPosition[0] == destination[0] && initialPosition[1] == destination[1]) {
        console.log("456");
        return moveHistory;
    }

    let disabledMoves = [false, false, false, false, false, false, false, false];
    let moves = [];
    moves[0] = [initialPosition[0]+1, initialPosition[1]+2];
    moves[1] = [initialPosition[0]+2, initialPosition[1]+1];
    moves[2] = [initialPosition[0]+2, initialPosition[1]-1];
    moves[3] = [initialPosition[0]+1, initialPosition[1]-2];
    moves[4] = [initialPosition[0]-1, initialPosition[1]-2];
    moves[5] = [initialPosition[0]-2, initialPosition[1]-1];
    moves[6] = [initialPosition[0]-2, initialPosition[1]+1];
    moves[7] = [initialPosition[0]-1, initialPosition[1]+2];

    //check if move is repeating
    for (let i=0; i<8; i++) {
        for (let j=0; j<moveHistory.length; j++) {
            if (moveHistory[j][0] == moves[i][0] && moveHistory[j][1] == moves[i][1]) {
                disabledMoves[i] = true;
                //console.log("disabled");
                //console.log(disabledMoves);
            }
        }
    }

    //call recursion for each move
    for (let i=0; i<8; i++) {
        if (moves[i][0] >= 0 && moves[i][0] <= 7 && moves[i][1] >= 0 && moves[i][1] <= 7) {
            //console.log("moves");
            //console.log(moves[i]);
            //console.log(disabledMoves);
            if (disabledMoves[i] == false) {
                //console.log("call");
                let newMoveHistory = knightMoves(moves[i], destination, moveHistory);
                //console.log(newMoveHistory);
                if (newMoveHistory.length < moveHistory.length) {
                    moveHistory = newMoveHistory;
                }
                console.log("oooo");
            }
        }
    }
    
    //console.log("ppp");
    //console.log(moveHistory);
    console.log("KONIEC");
    return moveHistory;
}

console.log(knightMoves([0, 0], [2, 1]));
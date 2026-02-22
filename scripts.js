const knightMoves = function(start, destination, moveHistory=[], shortest = 100) {
    //First check if we aren't checking a route that we know to be too long.
    if (moveHistory.length>shortest) {
        return false;
    }

    //Check if the destination is faulty
    if (destination[0]>7 || destination[0]<0 || destination[1]>7 || destination[0]<0) {
        throw Error;
    }

    let newMoveHistory = moveHistory.slice();   //Copy move history to avoid altering the original
    newMoveHistory.push(start); //Add current position to move history

    //Check if at destination
    if (start[0] == destination[0] && start[1] == destination[1]) {
        return newMoveHistory;
    }
    
    let possibleMoves = checkPossibleMoves(start);  //Get 8 possible moves
    let avalibleMoves = checkDisabledMoves(newMoveHistory, possibleMoves); //Narrow it down to the tiles that ere not visited yet
    let possibleRoutes = []; //Array for storing various routes to the destination, later used to pick the shortest one

    //Go through all moves
    for (let i=0; i<avalibleMoves.length; i++) {
        let move = avalibleMoves[i]; //Store the move
        let possibleRoute = knightMoves(move, destination, newMoveHistory, shortest); //Find a route to the destination
        //possible Route is false if no route to the destination exists, impossible to reach on first function call, very probable on longer routes that went off track
        if (possibleRoute != false) {
            if (possibleRoute.length < shortest) {
                shortest = possibleRoute.length;   //if found route is shorter than shortest route found, it becomes the new shortest route, to the end we store it's length
            }
        }

        if (possibleRoute.length>0) {  //making sure that knightMoves returned an array
            possibleRoutes.push(possibleRoute);  //storing that route in an array of all possible routes
        }
    }

    //if we stopped searching through routes, lets select the shortest of all stored routes and return it
    for (let i=0; i<possibleRoutes.length; i++) {
        if (possibleRoutes[i].length == shortest) {
            return possibleRoutes[i];
        }
    }

    //failsafe, return false, as if no route exists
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

console.log(knightMoves([0,0],[3,3]));
console.log(knightMoves([0,0],[1,1]));
console.log(knightMoves([3,3],[0,0]));
console.log(knightMoves([0,0],[7,7]));
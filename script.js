let board = document.querySelectorAll('.box');
let btn = document.querySelector('#reset');
let result = document.querySelector('#result');

let turn = "X";
let gameActive = true;

let winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
//check for win logic
const checkWin = () => {
    for (let winCondition of winConditions) {
        let position1 = board[winCondition[0]].innerText;
        let position2 = board[winCondition[1]].innerText;
        let position3 = board[winCondition[2]].innerText;
        
        if (position1 === position2 && position2 === position3 && position1 !== '') {
            result.innerText = `Player ${position1} wins!`;
            result.style.fontWeight = 'bold';
            result.style.fontSize = '24px';
            gameActive = false;
            return true;
        }
    }
    
    // Check for tie logic
    let boardFull = Array.from(board).every(box => box.innerText !== '');
    if (boardFull && gameActive) {
        result.innerText = "It's a tie!";
        result.style.fontWeight = 'bold';
            result.style.fontSize = '24px';
        gameActive = false;
        return true;
    }
    
    return false;
};
//Trun logic
board.forEach(box => {
    box.addEventListener('click', () => {
        if (box.innerText === '' && gameActive) {
            box.innerText = turn;
            checkWin();
            turn = turn === 'X' ? 'O' : 'X';
        }
    });
});
//button logic
btn.addEventListener('click', () => {
    board.forEach(box => {
        box.innerText = '';
    });
    result.innerText = '';
    turn = 'X';
    gameActive = true;
});
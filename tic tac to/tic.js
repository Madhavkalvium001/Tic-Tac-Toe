const boxes = document.querySelectorAll('.box');
const resetBtn = document.getElementById('resetBtn');
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function checkWinner() {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            gameActive = false;
            alert(`${gameBoard[a]} wins!`);
            return true;
        }
    }
    
    // Check for draw
    if (gameBoard.every(box => box !== '')) {
        gameActive = false;
        alert('Game is a Draw!');
        return true;
    }
    
    return false;
}

function handleBoxClick(e) {
    const index = parseInt(e.target.dataset.index);
    
    // Prevent clicking on already filled boxes
    if (gameBoard[index] !== '' || !gameActive) {
        return;
    }
    
    gameBoard[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add('active');
    
    if (checkWinner()) {
        return;
    }
    
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

function resetGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    
    boxes.forEach(box => {
        box.textContent = '';
        box.classList.remove('active');
    });
}

boxes.forEach(box => box.addEventListener('click', handleBoxClick));
resetBtn.addEventListener('click', resetGame);
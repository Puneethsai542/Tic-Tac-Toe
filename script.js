// script.js
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let scores = { X: 0, O: 0 };
let winningLine = null;

const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

const statusElement = document.getElementById('status');
const scoreXElement = document.getElementById('score-x');
const scoreOElement = document.getElementById('score-o');
const cells = document.querySelectorAll('.cell');
const gameBoardElement = document.getElementById('game-board');

function handleCellClick(e) {
    const cell = e.target;
    const index = parseInt(cell.getAttribute('data-index'));

    if (gameBoard[index] !== '' || !gameActive) return;

    gameBoard[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());

    // Add placement animation
    cell.style.animation = 'none';
    cell.offsetHeight; // Trigger reflow
    cell.style.animation = 'pulse 0.3s ease-in-out';

    if (checkWinner()) {
        handleWin();
    } else if (isBoardFull()) {
        handleDraw();
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateStatus();
    }
}

function checkWinner() {
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            drawWinningLine(combination);
            return true;
        }
    }
    return false;
}

function drawWinningLine(combination) {
    if (winningLine) {
        winningLine.remove();
    }

    const [a, b, c] = combination;
    const cell1 = cells[a];
    const cell2 = cells[c];
    
    const rect1 = cell1.getBoundingClientRect();
    const rect2 = cell2.getBoundingClientRect();
    const boardRect = gameBoardElement.getBoundingClientRect();

    const line = document.createElement('div');
    line.className = 'winning-line';

    // Calculate line position and rotation
    const x1 = rect1.left + rect1.width / 2 - boardRect.left;
    const y1 = rect1.top + rect1.height / 2 - boardRect.top;
    const x2 = rect2.left + rect2.width / 2 - boardRect.left;
    const y2 = rect2.top + rect2.height / 2 - boardRect.top;

    const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

    line.style.width = length + 'px';
    line.style.left = x1 + 'px';
    line.style.top = y1 + 'px';
    line.style.transformOrigin = '0 0';
    line.style.transform = `rotate(${angle}deg)`;

    gameBoardElement.appendChild(line);
    winningLine = line;

    // Highlight winning cells
    combination.forEach(index => {
        cells[index].classList.add('winner');
    });
}

function isBoardFull() {
    return gameBoard.every(cell => cell !== '');
}

function handleWin() {
    gameActive = false;
    scores[currentPlayer]++;
    updateScores();
    statusElement.textContent = `Player ${currentPlayer} Wins!`;
    statusElement.classList.add('game-over');
}

function handleDraw() {
    gameActive = false;
    statusElement.textContent = "It's a Draw!";
    statusElement.classList.add('game-over');
}

function updateStatus() {
    statusElement.textContent = `Player ${currentPlayer}'s Turn`;
    statusElement.classList.remove('game-over');
}

function updateScores() {
    scoreXElement.textContent = scores.X;
    scoreOElement.textContent = scores.O;
}

function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'winner');
    });

    if (winningLine) {
        winningLine.remove();
        winningLine = null;
    }

    updateStatus();
}

function newGame() {
    scores = { X: 0, O: 0 };
    updateScores();
    resetGame();
}

// Initialize game
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

updateStatus();
updateScores();

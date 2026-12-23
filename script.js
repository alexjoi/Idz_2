const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");
const twoPlayersBtn = document.getElementById("twoPlayersBtn");
const computerBtn = document.getElementById("computerBtn");

const gamesCount = document.getElementById("gamesCount");
const xWins = document.getElementById("xWins");
const oWins = document.getElementById("oWins");
const draws = document.getElementById("draws");

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let gameMode = "two";
let stats = {
    games: 0,
    x: 0,
    o: 0,
    draws: 0
};

function updateStatus(message) {
    statusText.textContent = message;
}

function renderBoard() {
    cells.forEach((cell, index) => {
        cell.textContent = board[index];
        cell.classList.remove("x", "o", "winner");

        if (board[index] === "X") {
            cell.classList.add("x");
        }

        if (board[index] === "O") {
            cell.classList.add("o");
        }

        cell.disabled = !gameActive || board[index] !== "";
    });
}

function checkWinner() {
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            return combination;
        }
    }

    return null;
}

function finishGame(winnerCombination) {
    gameActive = false;
    stats.games++;

    if (winnerCombination) {
        const winner = board[winnerCombination[0]];

        if (winner === "X") {
            stats.x++;
        } else {
            stats.o++;
        }

        winnerCombination.forEach(index => {
            cells[index].classList.add("winner");
        });

        updateStatus(`Переміг гравець ${winner}!`);
    } else {
        stats.draws++;
        updateStatus("Нічия!");
    }

    updateStatistics();
    renderBoard();
}

function updateStatistics() {
    gamesCount.textContent = stats.games;
    xWins.textContent = stats.x;
    oWins.textContent = stats.o;
    draws.textContent = stats.draws;
}

function makeMove(index) {
    if (!gameActive || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;

    const winnerCombination = checkWinner();

    if (winnerCombination) {
        finishGame(winnerCombination);
        return;
    }

    if (!board.includes("")) {
        finishGame(null);
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    renderBoard();

    if (gameMode === "computer" && currentPlayer === "O") {
        updateStatus("Хід комп'ютера...");
        setTimeout(computerMove, 500);
    } else {
        updateStatus(`Хід гравця ${currentPlayer}`);
    }
}

function computerMove() {
    if (!gameActive || gameMode !== "computer") {
        return;
    }

    let move = findBestMove("O");

    if (move === -1) {
        move = findBestMove("X");
    }

    if (move === -1 && board[4] === "") {
        move = 4;
    }

    if (move === -1) {
        const corners = [0, 2, 6, 8];
        const availableCorners = corners.filter(index => board[index] === "");

        if (availableCorners.length > 0) {
            move = availableCorners[
                Math.floor(Math.random() * availableCorners.length)
            ];
        }
    }

    if (move === -1) {
        const availableMoves = board
            .map((value, index) => value === "" ? index : -1)
            .filter(index => index !== -1);

        move = availableMoves[
            Math.floor(Math.random() * availableMoves.length)
        ];
    }

    if (move !== -1) {
        makeMove(move);
    }
}

function findBestMove(player) {
    for (const combination of winningCombinations) {
        const emptyCells = combination.filter(index => board[index] === "");
        const playerCells = combination.filter(index => board[index] === player);

        if (emptyCells.length === 1 && playerCells.length === 2) {
            return emptyCells[0];
        }
    }

    return -1;
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    updateStatus("Хід гравця X");
    renderBoard();
}

function setGameMode(mode) {
    gameMode = mode;

    twoPlayersBtn.classList.toggle("active", mode === "two");
    computerBtn.classList.toggle("active", mode === "computer");

    resetGame();
}

cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {
        makeMove(index);
    });
});

restartBtn.addEventListener("click", resetGame);

twoPlayersBtn.addEventListener("click", () => {
    setGameMode("two");
});

computerBtn.addEventListener("click", () => {
    setGameMode("computer");
});

renderBoard();
updateStatistics();

const aboutBtn = document.getElementById("aboutBtn");
const aboutModal = document.getElementById("aboutModal");
const closeModal = document.getElementById("closeModal");

aboutBtn.addEventListener("click", () => {
    aboutModal.classList.add("active");
});

closeModal.addEventListener("click", () => {
    aboutModal.classList.remove("active");
});

aboutModal.addEventListener("click", (event) => {
    if (event.target === aboutModal) {
        aboutModal.classList.remove("active");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        aboutModal.classList.remove("active");
    }
});
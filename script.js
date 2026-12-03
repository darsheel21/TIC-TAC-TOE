// ---------- 1. Game data (variables) ----------

// An array with 9 spots for the 9 cells. "" means empty.
let board = ["", "", "", "", "", "", "", "", ""];

// Whose turn is it? X always starts.
let currentPlayer = "X";

// Is the game still going? Becomes false after a win or draw.
let gameActive = true;

// All 8 ways to win, written as cell numbers:
// 3 rows, 3 columns, 2 diagonals.
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],   // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],   // columns
  [0, 4, 8], [2, 4, 6]               // diagonals
];

// ---------- 2. Grab HTML elements ----------
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

// ---------- 3. Handle a player's move ----------
function handleCellClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);   // which cell? (0 to 8)

  // Stop if the cell is taken or the game is over
  if (board[index] !== "" || !gameActive) {
    return;
  }

  // Save the move in the array AND show it on screen
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add("taken", currentPlayer.toLowerCase()); // "x" or "o" for colors

  // Check what happened after this move
  if (checkWin()) {
    statusText.textContent = "Player " + currentPlayer + " wins! 🎉";
    gameActive = false;
  } else if (checkDraw()) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
  } else {
    switchPlayer();
  }
}

// ---------- 4. Check for a win ----------
function checkWin() {
  // Loop through every winning combination
  for (let i = 0; i < winningCombinations.length; i++) {
    const combo = winningCombinations[i];
    const a = combo[0];
    const b = combo[1];
    const c = combo[2];

    // Are all three cells filled AND the same?
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      // Highlight the three winning cells
      cells[a].classList.add("win");
      cells[b].classList.add("win");
      cells[c].classList.add("win");
      return true;
    }
  }
  return false;   // no combination matched
}

// ---------- 5. Check for a draw ----------
function checkDraw() {
  // A draw = no empty cells left (we already know nobody won)
  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      return false;   // found an empty cell, game goes on
    }
  }
  return true;
}

// ---------- 6. Switch players ----------
function switchPlayer() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
  statusText.textContent = "Player " + currentPlayer + "'s turn";
}

// ---------- 7. Restart the game ----------
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";

  // Clear every cell on the screen
  cells.forEach(function (cell) {
    cell.textContent = "";
    cell.classList.remove("taken", "x", "o", "win");
  });
}

// ---------- 8. Event listeners ----------
// Listen for a click on each cell
cells.forEach(function (cell) {
  cell.addEventListener("click", handleCellClick);
});

// Listen for a click on the restart button
restartButton.addEventListener("click", restartGame);

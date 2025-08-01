const emojis = ["🍕", "🚀", "🎮", "🐱", "🌈", "⚽", "🎧", "🍩"];
const questionEmoji = "❓";
let cards = [...emojis, ...emojis]; // duplicate for pairs
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;

const board = document.getElementById("gameBoard");
const moveDisplay = document.getElementById("moveCount");
const resetBtn = document.getElementById("resetBtn");

// Shuffle function (placeholder, replace with actual shuffle logic)
function shuffle(array) {
  // ... code goes here ...

  return array;
}

// createBoard function to initialize the game board
function createBoard() {
  // ... code goes here ...
}

// function to filp a card when clicked
function flipCard() {
  // ... code goes here ...
}

// function to check if two flipped cards match
function checkForMatch() {
  // ... code goes here ...
}

// function to reset the filps after checking for a match²
function resetFlips() {
  // ... code goes here ...
}

resetBtn.addEventListener("click", createBoard);

// Start the game
createBoard();

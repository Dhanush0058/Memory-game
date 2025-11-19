const emojis = [
    "😀","😁","😂","🤣","😎","😍","😘","😜",
    "🤖","👻","💀","🐱","🐶","🐼","🐵","🐸",
    "🍎","🍓","🍕","🍔","🍟","🍩","⚽","🏀",
    "🌮","🐻","👽","🤡","🥳","😇","🤠","🎲"
];

const flipSound = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_5aaf3c6e45.mp3");
const matchSound = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_0faf2bb7a3.mp3");
const winSound = new Audio("https://cdn.pixabay.com/download/audio/2021/08/08/audio_36b0da2dd3.mp3");

let boardSize = 4;
let gameArray = [];
let firstCard = null;
let lockBoard = false;
let moves = 0;
let time = 0;
let timerInterval;

function generateBoard() {
    const pairs = (boardSize * boardSize) / 2;
    const selected = emojis.slice(0, pairs);
    gameArray = [...selected, ...selected].sort(() => Math.random() - 0.5);
}

function loadBoard() {
    const board = document.getElementById("gameBoard");
    board.innerHTML = "";
    board.style.gridTemplateColumns = `repeat(${boardSize}, 1fr)`;

    gameArray.forEach(emoji => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.value = emoji;

        card.innerHTML = `
            <div class="front">${emoji}</div>
            <div class="back"></div>
        `;

        card.onclick = () => flipCard(card);
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard || card.classList.contains("flip")) return;

    flipSound.play();
    card.classList.add("flip");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    moves++;
    document.getElementById("moveCount").textContent = moves;

    checkMatch(card);
}

function checkMatch(secondCard) {
    if (firstCard.dataset.value === secondCard.dataset.value) {
        matchSound.play();
        firstCard = null;

        if (document.querySelectorAll(".flip").length === gameArray.length) {
            setTimeout(showWinPopup, 400);
        }

    } else {
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove("flip");
            secondCard.classList.remove("flip");
            firstCard = null;
            lockBoard = false;
        }, 800);
    }
}

function startTimer() {
    time = 0;
    document.getElementById("timer").textContent = time;

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        time++;
        document.getElementById("timer").textContent = time;
    }, 1000);
}

function startGame() {
    moves = 0;
    document.getElementById("moveCount").textContent = moves;

    firstCard = null;
    lockBoard = false;

    generateBoard();
    loadBoard();
    startTimer();
}

function changeLevel() {
    boardSize = parseInt(document.getElementById("levelSelect").value);
    startGame();
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

function showWinPopup() {
    clearInterval(timerInterval);
    winSound.play();
    document.getElementById("finalMoves").textContent = moves;
    document.getElementById("finalTime").textContent = time;
    document.getElementById("winPopup").style.display = "flex";
}

function closePopup() {
    document.getElementById("winPopup").style.display = "none";
    startGame();
}

startGame();

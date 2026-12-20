import { Chess } from 'https://cdn.jsdelivr.net/npm/chess.js@1/+esm';

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyD01507MKn9qHKTdrnPGQSPbQll3udXRBY",
    authDomain: "chess-game-72f4a.firebaseapp.com",
    projectId: "chess-game-72f4a",
    storageBucket: "chess-game-72f4a.firebasestorage.app",
    messagingSenderId: "140882409723",
    appId: "1:140882409723:web:c0859de921d830d8e7585e",
    measurementId: "G-9WKDBX744N",
    databaseURL: "https://chess-game-72f4a-default-rtdb.europe-west1.firebasedatabase.app"
};
const params = new URLSearchParams(window.location.search);
let gameId = params.get('game');  /* read game id from link */
if (!gameId) {
    gameId = crypto.randomUUID();
    history.replaceState(null, '', `?game=${gameId}`);
}

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const gameRef = ref(db, `games/${gameId}`);

const game = new Chess();
const symbols = { k: '♚\uFE0E', q: '♛\uFE0E', r: '♜\uFE0E', b: '♝\uFE0E', n: '♞\uFE0E', p: '♟\uFE0E' };
let selectedSquare = null;

const letters = 'abcdefgh';
const board = document.getElementById('board');

const buttons = document.getElementById('buttons');
const gameBoard = document.getElementById('game-board');
function startGame () {
    gameBoard.classList.remove("hidden");
    buttons.classList.add("hidden"); /* buttons are hidden, game is shown */
    drawBoard();
    onValue(gameRef, function(snapshot) {
        clearHighlights();
        selectedSquare = null;
        const fen = snapshot.val();
        if (fen == null) {
            return;
        }
        else {
            game.load(fen);
            drawPieces();
        }
    })
}

let myColour = null;
const whiteButton = document.getElementById('white-button');
const blackButton = document.getElementById('black-button');

whiteButton.addEventListener("click", function() {
    myColour = 'w';
    startGame();
})
blackButton.addEventListener("click", function() {
    myColour = 'b';
    startGame();
})

const newGame = document.getElementById('new-game');
newGame.addEventListener("click", function() {
    if (confirm("Start a new game? The current progress will be lost.")) {
        game.reset();
        set(gameRef, game.fen());
    }
})

function showTurn () {
    const turnMessage = document.getElementById("turn");
    if (game.isGameOver()) { /* detecting end of game */
        if (game.isCheckmate()) {
            if (game.turn() == 'w') {
                turnMessage.textContent = "Black wins!";
            }
            else {
                turnMessage.textContent = "White wins!";
            }
        }
        if (game.isStalemate()) {
            turnMessage.textContent = "Draw by stalemate";
        }
        if (game.isDrawByFiftyMoves()) {
            turnMessage.textContent = "Draw by 50-move rule";
        }
        if (game.isInsufficientMaterial()) {
            turnMessage.textContent = "Draw by insufficient material";
        }
        if (game.isThreefoldRepetition()) {
            turnMessage.textContent = "Draw by threefold repetition";
        }
    }
    else {
        if (game.turn() == 'w') {
            turnMessage.textContent = "White's turn";
        }
        else {
            turnMessage.textContent = "Black's turn";
        }
    }
}

function clearHighlights () { /* clearing the highlighted squares */
    const highlights = document.querySelectorAll(".highlight"); /* list of all highlighted squares */
    for (const highlighted of highlights) {
        highlighted.classList.remove("highlight") /* remove the class off of each item */
    }
}

function drawPieces () {
    const squares = document.querySelectorAll(".light-square, .dark-square") /* light or dark square */
    for (const square of squares) {
        square.textContent = '' /* clearing the text */
        square.classList.remove("light-piece", "piece", "dark-piece") /* clears class fields */

        const piece = game.get(square.dataset.name)

        if (piece) {
            square.classList.add('piece');
            square.textContent = symbols[piece.type]; /* if piece for square, make the text of div = type of piece */
            
            if (piece.color == 'w') {
                square.classList.add('light-piece');
            }
            else {
                square.classList.add('dark-piece');
            }
        }
    }
    showTurn();
}

function drawBoard() {
    let rows = [8, 7, 6, 5, 4, 3, 2, 1];
    let columns = [1, 2, 3, 4, 5, 6, 7, 8];

    if (myColour == 'b') {
        rows.reverse();
        columns.reverse();
    }
    for (const row of rows) { /* reversed if black */
        for (const column of columns) { 
            const square = document.createElement('div');
            /* even, then dark */
            /* odd, then light */
            if ((row + column) % 2 == 0) { 
                square.className = 'dark-square'; 
            }
            else {
                square.className = 'light-square'; 
            }

            const letter = letters[column - 1]; /* array starts from 0 */
            square.dataset.name = letter + row; /* letter and rank */

            square.addEventListener("click", function() {
                console.log(square.dataset.name); /* the new square */

                if (myColour != game.turn()) {
                    return;
                }
                
                let promotedPiece = 'q';
                if (selectedSquare && square.classList.contains('highlight')) { /* you have clicked and it is highlighted, so move */
                    if (game.get(selectedSquare).type == 'p' && (row == 8 || row == 1)) { /* pawn and it's going to the last rank */
                        promotedPiece = prompt("Promote to: q (queen), r (rook), b (bishop) or n (knight)");
                        const possiblePromotions = ["q", "r", "b", "n"];
                        if (!possiblePromotions.includes(promotedPiece)) {
                            promotedPiece = 'q';
                        }
                    }
                    game.move({from: selectedSquare, to: square.dataset.name, promotion: promotedPiece});
                    set(gameRef, game.fen());
                    drawPieces();
                    selectedSquare = null;
                    clearHighlights();
                }
                else {
                    const moves = game.moves({"square": square.dataset.name, verbose: true}); 
                    console.log(moves);
                    if (moves.length == 0) {
                        selectedSquare = null;
                    }
                    else {
                        selectedSquare = square.dataset.name; /* takes the square you are on currently (as long as there is a piece) */
                    }
                    clearHighlights();

                    for (const move of moves) {
                        console.log(move.to);
                        const target = document.querySelector(`[data-name="${move.to}"]`); /* first element to match */ 
                        target.classList.add('highlight'); 
                    }
                }
            })
            board.appendChild(square);
        }
    }
    drawPieces();
}



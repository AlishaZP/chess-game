import { Chess } from 'https://cdn.jsdelivr.net/npm/chess.js@1/+esm';

const game = new Chess();
const symbols = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };

const letters = 'abcdefgh';
const board = document.getElementById('board');

for (let row = 8; row > 0; row--) { /* 8, 7, 6 ... 1 */
    for (let column = 1; column < 9; column++) { 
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
            console.log(square.dataset.name);
            const moves = game.moves({"square": square.dataset.name, verbose: true}); 
            console.log(moves);

            const highlights = document.querySelectorAll(".highlight"); /* list of all highlighted squares */
            for (const highlighted of highlights) {
                highlighted.classList.remove("highlight") /* remove the class off of each item */
            }

            for (const move of moves) {
                console.log(move.to);
                const target = document.querySelector(`[data-name="${move.to}"]`); /* first element to match */ 
                target.classList.add('highlight'); 
            }
        })

        /* use rank to get piece */
        const piece = game.get(letter + row); 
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

        board.appendChild(square);
    }
}

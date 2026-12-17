import { Chess } from 'https://cdn.jsdelivr.net/npm/chess.js@1/+esm';

const game = new Chess();
const symbols = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };

const letters = 'abcdefgh'
const board = document.getElementById('board');
for (let row = 8; row > 0; row--) { 
    for (let column = 1; column < 9; column++) { 
        const square = document.createElement('div')

        if ((row + column) % 2 == 0) { 
            square.className = 'dark-square'
        }
        else {
            square.className = 'light-square'
        }

        const letter = letters[column - 1]; /* array starts from 0 */
        square.dataset.name = letter + row /* letter and rank */

        const piece = game.get(letter + row);
        if (piece) {
            square.textContent = symbols[piece.type];
        }

        board.appendChild(square)
    }
}

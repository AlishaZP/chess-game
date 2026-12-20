# Chess Game

## Overview
A personalised chess game I'm building so my brother and I can play while he's abroad.

## Project Structure
```
chess-game
├── index.html
├── script.js
├── style.css
├── README.md
├── database.rules.json
```

## Built with
- HTML
- CSS
- JavaScript (chess.js)

## How to play
- Clone the repository and open index.html with Live Server
- White starts
- Clicking a piece shows its possible moves
- Clicking one of the highlighted squares moves it to that square
- Normal chess rules apply

## Features
- Legal move highlighting
- Alternates turns
- Checkmate and draw detection
- Pawn promotion
- Ability to choose the promoted piece

## Security
Database rules only allow saving games and each game must be a valid-length FEN

## Planned features
- Online play
- Custom colour scheme
- Nicer promotion menu
- Captured pieces on the side
- History of each player's chess moves
- Flips board for each turn
- Change 'new game' button at the end of a game

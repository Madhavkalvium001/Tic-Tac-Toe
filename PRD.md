# Tic Tac Toe Game

## Product Requirements Document (PRD)

### 1. Product Overview

Tic Tac Toe is a simple two-player browser-based game. Two players take turns placing **X** and **O** on a 3×3 game board.

The objective is to place three identical symbols in a horizontal, vertical, or diagonal row before the opponent does.

The game is developed using:

* HTML for the structure
* CSS for the user interface and styling
* JavaScript for the game logic and user interaction

### 2. Objective

The main objective of the project is to provide a simple and interactive Tic Tac Toe game that can be played directly in a web browser without requiring a backend or database.

### 3. Target Users

The application is designed for:

* Students learning web development
* Beginners learning JavaScript
* Users who want to play a simple two-player game
* Anyone looking for a small browser-based game

### 4. Functional Requirements

#### FR1: Display Game Board

The system must display a 3×3 grid containing nine clickable boxes.

#### FR2: Player Turns

The game must start with player **X**.

After every valid move, the turn must switch between X and O.

#### FR3: Place Player Symbol

When a player clicks an empty box:

1. The current player's symbol is placed in the box.
2. The corresponding position is stored in the game board.
3. The selected box becomes inactive.

#### FR4: Prevent Invalid Moves

The system must not allow a player to:

* Select an already occupied box
* Continue playing after the game has ended

#### FR5: Check Winner

After every valid move, the system must check all possible winning combinations.

There are eight possible winning combinations:

* Three rows
* Three columns
* Two diagonals

#### FR6: Display Winner

When a player completes a winning combination, the system must display an alert such as:

`X wins!`

or

`O wins!`

The game must then stop accepting moves.

#### FR7: Detect Draw

If all nine boxes are filled and there is no winner, the system must display:

`Game is a Draw!`

The game must then stop.

#### FR8: Reset Game

The Reset Game button must:

* Clear all nine boxes
* Reset the board
* Set the current player back to X
* Allow the game to start again

### 5. Non-Functional Requirements

#### Performance

The game should respond immediately to user clicks.

#### Usability

The interface should be simple and easy to understand.

#### Responsiveness

The game board should adjust according to the screen size using viewport-based CSS units.

#### Compatibility

The application should work in modern web browsers such as Chrome, Edge, Firefox, and Safari.

#### Maintainability

The HTML, CSS, and JavaScript should remain separated into different files.

### 6. User Flow

1. User opens the game.
2. A 3×3 board is displayed.
3. Player X makes the first move.
4. Player O makes the next move.
5. Players continue taking turns.
6. After every move, the system checks for a winner.
7. If a player wins, the game ends.
8. If all boxes are filled without a winner, the game ends in a draw.
9. User can press Reset Game to start a new game.

### 7. Out of Scope

The current version does not include:

* Online multiplayer
* Computer/AI opponent
* User accounts
* Database storage
* Score history
* Multiplayer over the internet
* Sound effects
* Login or registration
* Backend server

### 8. Future Enhancements

Possible future improvements include:

* Single-player mode against AI
* Scoreboard
* Player name input
* Winning-line animation
* Sound effects
* Dark/light mode
* Game history
* Online multiplayer
* Better mobile UI

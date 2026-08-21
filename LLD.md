# Tic Tac Toe Game

## Low-Level Design (LLD)

### 1. Variables

#### boxes

```javascript
const boxes = document.querySelectorAll('.box');
```

Stores references to all nine game boxes.

#### resetBtn

```javascript
const resetBtn = document.getElementById('resetBtn');
```

Stores the reference to the Reset Game button.

#### currentPlayer

```javascript
let currentPlayer = 'X';
```

Stores the player whose turn it currently is.

Initial value:

```text
X
```

#### gameBoard

```javascript
let gameBoard = ['', '', '', '', '', '', '', '', ''];
```

Stores the current state of all nine cells.

The indexes represent the board positions:

```text
0 | 1 | 2
---------
3 | 4 | 5
---------
6 | 7 | 8
```

Example:

```text
X | O | X
---------
  | X | O
---------
  |   | X
```

The array would contain:

```javascript
['X', 'O', 'X', '', 'X', 'O', '', '', 'X']
```

#### gameActive

```javascript
let gameActive = true;
```

Determines whether the game is still running.

Possible values:

```text
true  = game is active
false = game has ended
```

### 2. Winning Conditions

The application stores all eight possible winning combinations.

```javascript
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
```

They represent:

```text
Rows:
0 1 2
3 4 5
6 7 8

Columns:
0 3 6
1 4 7
2 5 8

Diagonals:
0 4 8
2 4 6
```

### 3. Function: checkWinner()

Purpose:

Checks whether the current game state contains a winning combination or a draw.

Algorithm:

```text
Start
  |
  v
Loop through winning conditions
  |
  v
Get three indexes
  |
  v
Check whether all three positions
contain the same non-empty value
  |
  +---- Yes ----> Set gameActive = false
  |                Display winner
  |
  No
  |
  v
Check whether all boxes are filled
  |
  +---- Yes ----> Set gameActive = false
  |                Display draw
  |
  No
  |
  v
Return false
```

### 4. Function: handleBoxClick()

Purpose:

Handles a player's move.

Process:

1. Get the clicked box index.
2. Check whether the box is already occupied.
3. Check whether the game is still active.
4. Store the current player's symbol.
5. Display the symbol.
6. Mark the box as active/used.
7. Check for a winner or draw.
8. If the game continues, switch the player.

Important code:

```javascript
const index = parseInt(e.target.dataset.index);
```

This obtains the index from the clicked HTML button.

### 5. Function: resetGame()

Purpose:

Restarts the complete game.

It performs three main operations:

```javascript
currentPlayer = 'X';
gameBoard = ['', '', '', '', '', '', '', '', ''];
gameActive = true;
```

It then loops through all boxes and clears their contents and CSS class.

### 6. Event Handling

Each game box receives a click event:

```javascript
boxes.forEach(box => 
    box.addEventListener('click', handleBoxClick)
);
```

When a box is clicked, `handleBoxClick()` is executed.

The Reset button receives another event:

```javascript
resetBtn.addEventListener('click', resetGame);
```

When the Reset Game button is clicked, `resetGame()` is executed.

### 7. Class and State Management

The `.active` CSS class is added after a box is selected:

```javascript
e.target.classList.add('active');
```

It is removed when the game is reset:

```javascript
box.classList.remove('active');
```

The class changes the cursor to indicate that the selected box cannot be used again.

### 8. Game State Example

Initial state:

```text
gameBoard = ['', '', '', '', '', '', '', '', '']
currentPlayer = 'X'
gameActive = true
```

After X selects position 0:

```text
gameBoard = ['X', '', '', '', '', '', '', '', '']
currentPlayer = 'O'
gameActive = true
```

After O selects position 4:

```text
gameBoard = ['X', '', '', '', 'O', '', '', '', '']
currentPlayer = 'X'
gameActive = true
```

If X completes:

```text
X | X | X
---------
O | O | 
---------
  |   |
```

The system detects:

```javascript
[0, 1, 2]
```

and displays:

```text
X wins!
```

Then:

```javascript
gameActive = false;
```

### 9. Complexity Analysis

There are only eight winning combinations.

For every move, the application checks all eight combinations.

Therefore, the winner-checking operation is:

```text
Time Complexity: O(1)
```

because the number of combinations is fixed.

The game board contains exactly nine positions:

```text
Space Complexity: O(1)
```

### 10. Complete Module Relationship

```text
HTML
 |
 +-- 9 Game Boxes
 |
 +-- Reset Button
 |
 v
JavaScript
 |
 +-- gameBoard
 +-- currentPlayer
 +-- gameActive
 +-- winningConditions
 |
 +-- handleBoxClick()
 |       |
 |       +--> Update gameBoard
 |       +--> Update UI
 |       +--> checkWinner()
 |
 +-- checkWinner()
 |       |
 |       +--> Winner
 |       +--> Draw
 |       +--> Continue Game
 |
 +-- resetGame()
         |
         +--> Clear Board
         +--> Reset Player
         +--> Activate Game
```

### 11. Conclusion

The Tic Tac Toe project follows a simple client-side architecture. HTML manages the structure, CSS manages the presentation, and JavaScript manages the complete game logic.

The design is modular enough for future features such as AI gameplay, score tracking, animations, sound effects, and online multiplayer.

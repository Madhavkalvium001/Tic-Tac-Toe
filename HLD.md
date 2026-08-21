# Tic Tac Toe Game

## High-Level Design (HLD)

### 1. System Overview

The Tic Tac Toe application is a client-side web application.

It consists of three main components:

1. HTML
2. CSS
3. JavaScript

There is no backend server or database in the current implementation.

### 2. High-Level Architecture

```text
                  Tic Tac Toe Application
                           |
             +-------------+-------------+
             |             |             |
           HTML           CSS        JavaScript
             |             |             |
        Game Structure   Styling      Game Logic
             |             |             |
             +-------------+-------------+
                           |
                      User Interface
                           |
                    User Interaction
```

### 3. HTML Layer

The HTML file provides the structure of the application.

Main components:

* Page heading
* Game container
* 3×3 game board
* Nine buttons representing game cells
* Reset Game button

Each game cell has a `data-index` attribute.

Example:

```html
<button class="box" data-index="0"></button>
```

The `data-index` identifies the position of the box in the JavaScript game board.

### 4. CSS Layer

The CSS file controls the visual appearance.

It is responsible for:

* Page background
* Heading styling
* Board size
* 3×3 grid layout
* Box styling
* Hover effect
* Reset button styling
* Responsive sizing

The game board uses CSS Grid:

```css
grid-template-columns: repeat(3, 1fr);
grid-template-rows: repeat(3, 1fr);
```

This creates the 3×3 layout.

### 5. JavaScript Layer

JavaScript contains the complete game logic.

It is responsible for:

* Detecting button clicks
* Tracking player turns
* Storing moves
* Checking winning combinations
* Detecting draws
* Preventing invalid moves
* Resetting the game

### 6. Data Flow

```text
User clicks a box
        |
        v
handleBoxClick()
        |
        v
Check whether box is available
        |
        v
Store X/O in gameBoard
        |
        v
Display X/O in HTML
        |
        v
checkWinner()
       / \
      /   \
 Winner?  No Winner
   |          |
   v          v
Game Ends   Check Draw
              |
          +---+---+
          |       |
        Draw     No Draw
          |       |
          v       v
      Game Ends  Switch Player
```

### 7. Component Responsibilities

| Component          | Responsibility                    |
| ------------------ | --------------------------------- |
| HTML               | Creates the game structure        |
| CSS                | Controls appearance and layout    |
| JavaScript         | Controls game behavior            |
| Game Board         | Stores current moves              |
| Reset Button       | Restarts the game                 |
| Winning Conditions | Defines possible winning patterns |

### 8. Storage

The application uses an in-memory JavaScript array:

```javascript
let gameBoard = ['', '', '', '', '', '', '', '', ''];
```

No external storage is required.

When the browser page is refreshed, the game state is lost.

### 9. External Dependencies

The project has no external libraries or frameworks.

Technology stack:

```text
HTML5
CSS3
JavaScript
```

### 10. Security

Since the application is completely client-side and does not collect user data or communicate with a backend, there are no major security requirements for the current version.

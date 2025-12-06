# Pokémon Memory Game

A simple card matching game built with Next.js and React using the App Router structure.

**Current Status:** The project structure is complete, but most of the core game logic is currently unfinished. This README describes the intended architecture and components.

## Getting It Running

You will need Node.js and npm installed.

1.  **Clone the project:**
    ```bash
    git clone [YOUR-REPO-URL]
    cd pokemon-memory-game
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    View the app at `http://localhost:3000`.

---

## Routes (App Router)

The application uses the Next.js App Router structure, where pages are defined by a `page.js` file inside a directory.

| Directory | Route Path | Purpose |
| :--- | :--- | :--- |
| `src/app/page.js` | `/` | The main game page, rendering the PokeGame component. |
| `src/app/high-scores/page.js` | `/high-scores` | Displays the top scores. |
| `src/app/instructions/page.js` | `/instructions` | Page detailing how to play the game. |

---

## Components Breakdown

### Game Components (`src/components/PokeGame/`)

This directory contains the main interactive parts of the game.

* **PokeGame**: The main container component. It provides the Game Context.
* **GameBoard**: Renders the grid layout for the cards.
* **PokeCard**: A single, clickable card that handles visual state and user input.
* **GameStatus**: Displays game score and level.
* **GameModals**: Handles conditional UI overlays.

### Other Components

* **header / footer**: Standard global navigation and layout components.
* **FetchData.js (in utils/)**: Intended for fetching initial Pokémon data and setting up the card array.

---

## State Management

The project uses the React Context API to manage state centrally:

* **GameContext.jsx**: Manages the active session state, including the cards array, flipped cards, move count, and game status.
* **HighScoresContext.jsx**: Manages persistent high-score data.

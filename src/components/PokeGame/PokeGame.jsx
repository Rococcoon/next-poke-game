// @ts-check

"use client";

/** @typedef {import("@/types/types").PokeGameContextValue} PokeGameContextValue */

import { usePokeGameContext } from "@/context/PokemonGameContext";
import styles from "./PokeGame.module.css";
import GameBoard from "./GameBoard/GameBoard";
import GameStatus from "./GameStatus/GameStatus";

export default function PokeGame() {
  // Access the data and functions from context
  /** @type {PokeGameContextValue} */
  const {
    randPokeData
  } = usePokeGameContext();

  // Determine if data has finished loading
  const isLoading = randPokeData.length === 0;

  return (
    <div className={styles.pokeGameContainer}>

      {/* Conditional Rendering, waits for fetch and data load to complete */}
      {isLoading ? (
        <div>
          <h1 className={styles.title}>Pokemon Memorization Game</h1>
          <p>Loading Pokémon data...</p>
        </div>
      ) : (
        // Once data is ready(fetched/shuffled) render the Game
        <div className={styles.pokeGameContainer}>
          <h1 className={styles.title}>Pokemon Memorization Game</h1>
          <GameStatus />
          <GameBoard />
        </div>
      )}
    </div>
  );
}

// @ts-check

'use client';

/** @typedef {import('@/types/types').PokeGameContextValue} PokeGameContextValue */

import { usePokeGameContext } from '@/context/PokemonGameContext';
import styles from "./GameStatus.module.css";

/**
 * Renders the current game status, the level and the current score
 * This component consumes the PokeGameContext.
 */
export default function GameStatus() {
  // Destructure values from Game context
  /** @type {PokeGameContextValue} */
  const {
    currentScore,
    pokeLevel,
  } = usePokeGameContext();

  return (
    <div className={styles.gameStatusContainer}>
      <h2 className={styles.gameStatusItem}>Score: {currentScore}</h2>
      <h2 className={styles.gameStatusItem}>Level: {pokeLevel}</h2>
    </div>
  );
}

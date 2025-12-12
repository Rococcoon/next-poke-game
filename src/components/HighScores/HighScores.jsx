// @ts-check

'use client';

/** @typedef {import('@/types/types').PokeGameContextValue} PokeGameContextValue */

import { usePokeGameContext } from '@/context/PokemonGameContext';
import styles from "./HighScores.module.css";

/**
 * Renders high scores list
 */
export default function HighScorePage() {
  // uses the context to get the current high score list
  /** @type {PokeGameContextValue} */
  const {
    highScoreList
  } = usePokeGameContext();

  return (
    <div className={styles.highScoresContainer}>
      <h1>🏆 Hall of Scores 🏆</h1>

      <div className={styles.scoreTableWrapper}>

        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Player</th>
              <th>Score</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {highScoreList.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', fontStyle: 'italic' }}>
                  No high scores recorded yet! Play a game to set one.
                </td>
              </tr>
            ) : (
              highScoreList.map((entry, index) => (
                <tr
                  key={index}
                  className={index === 0 ? styles.currentSessionRow : ''}
                >
                  <td>{index + 1}</td>
                  <td>{entry.name}</td>
                  <td>{entry.score}</td>
                  <td>{entry.date}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

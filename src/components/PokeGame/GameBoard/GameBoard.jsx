// @ts-check

'use client';

/** @typedef {import("@/types/types").PokemonData} PokemonData */
/** @typedef {import("@/types/types").PokeGameContextValue} PokeGameContextValue */

import { usePokeGameContext } from "@/context/PokemonGameContext";
import styles from "./GameBoard.module.css";
import PokeCard from "../PokeCard/PokeCard";

export default function GameBoard() {
  // Destructure values from the Game Context
  /** @type {PokeGameContextValue} */
  const {
    pokeLevel,
    randPokeData,
    checkSelectedPokemon,
  } = usePokeGameContext();

  // Get the array of Pokémon for the current level
  /** @type {PokemonData[]} */
  const currentPokemonSet = randPokeData[pokeLevel - 1] || [];

  return (
    <div className={styles.pokePlayContainer}>
      {currentPokemonSet.map(pokemon => (
        <PokeCard
          key={pokemon.id}
          pokemon={pokemon}
          handleCardClick={checkSelectedPokemon}
        />
      ))}
    </div>
  );
}

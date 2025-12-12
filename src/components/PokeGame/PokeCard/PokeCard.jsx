// @ts-check

/** @typedef {import("@/types/types").PokemonData} PokemonData */

import styles from "./PokeCard.module.css";

/**
 * @typedef {object} PokeCardProps
 * @property {PokemonData} pokemon - The data for the specific Pokemon to display.
 * @property {(pokemon: PokemonData) => void} handleCardClick - Function to call on click.
 */


/**
 * Renders a clickable pokemon card for each pokemon in the current level
 * @param {PokeCardProps} props
 */
export default function PokeCard({ pokemon, handleCardClick }) {

  /*
   * handler for when a pokemon is clicked
   * uses the passed handleCardClick which is a function from the Game Context
   * passes the id of the pokemon clicked to be used in game logic
   */
  const handleClick = () => {
    // Pass the Pokemon object back to the parent's logic
    handleCardClick(pokemon);
  };

  return (
    <div
      key={pokemon.id}
      className={styles.pokeItemContainer}
      onClick={handleClick}
    >
      {/* Null check for src */}
      <img
        src={pokemon.sprites.front_default ?? ""}
        alt={pokemon.name}
      />
      <p>{pokemon.name}</p>
    </div>
  );
}

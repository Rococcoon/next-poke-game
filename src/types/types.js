// @ts-check

/**
 * @typedef {object} PokemonData
 * @property {number} id - The Pokemon's Pokedex ID.
 * @property {string} name - The Pokemon's name.
 * @property {number} height
 * @property {number} weight
 * @property {object} sprites
 * @property {string | null} sprites.front_default - The URL for the default front sprite.
 */

/**
 * @typedef {object} ScoreEntry
 * @property {string} name - The name of the player (currently 'Player').
 * @property {number} score - The final score achieved in the game round.
 * @property {string} date - The time/date the score was recorded (session time).
 */

/**
 * @typedef {object} PokeGameContextValue
 * @property {PokemonData[]} pokemonData - All 151 fetched Pokemon data
 * @property {PokemonData[][]} randPokeData - Data organized by level (sets of 15)
 * @property {number} currentScore - The score in the current round
 * @property {ScoreEntry[]} highScoreList - Array of all scores recorded in the current session, sorted high to low.
 * @property {number} pokeLevel - The current game level (determines which randPokeData array index is used)
 * @property {(pokemon: PokemonData) => boolean} checkSelectedPokemon - Checks selection, updates score/resets game
 * @property {() => void} shuffleOnClick - Shuffles the current level's displayed Pokemon cards
 * @property {() => void} resetGame - Resets the game state (score, level, selections)
 */

export {};

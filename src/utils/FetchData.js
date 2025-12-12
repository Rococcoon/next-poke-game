// @ts-check

/** @typedef {import("@/types/types").PokemonData} PokemonData */

/**
 * @typedef {object} FetchResult
 * @property {string} name
 * @property {string} url
 */

/**
 * @typedef {object} PokeApiResponse
 * @property {number} count
 * @property {string | null} next
 * @property {string | null} previous
 * @property {FetchResult[]} results
 */

/**
 * Fetches the names and url for each pokemon endpoint
 * Then uses the name pokemon endpoint to fetch the data on each pokemon
 * @returns {Promise<PokemonData[]>} A promise that resolves to an array of Pokémon data objects.
 */
const fetchPokemonData = async () => {
  try {
    // 1. Fetch the initial list of Pokemon
    /** @type {Response} */
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    /** @type {PokeApiResponse} */
    const data = await response.json();

    // 2. Fetch detailed data for all Pokemon
    /** @type {string[]} */
    const pokemonNames = data.results.map((pokemon) => pokemon.name);

    // we now have the names we can use in the url to fetch the pokemon details
    /** @type {Promise<PokemonData>[]} */
    const detailPromises = pokemonNames.map(async (name) => {
      /** @type {Response} */
      const pokemonResponse = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name}`,
      );

      if (!pokemonResponse.ok) {
        throw new Error(
          `HTTP error! status: ${pokemonResponse.status} for ${name}`,
        );
      }

      /** @type {PokemonData} */
      const detailedPokemon = await pokemonResponse.json();
      return detailedPokemon;
    });

    // calls the detailPromises to populate data from PokeAPI
    /** @type {PokemonData[]} */
    const detailedData = await Promise.all(detailPromises);
    return detailedData;
  } catch (error) {
    console.error("Error fetching Pokemon data:", error);
    throw error;
  }
};

export default fetchPokemonData;

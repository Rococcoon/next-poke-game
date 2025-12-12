// @ts-check

'use client';

import React, { createContext, useState, useEffect, useContext } from 'react';
import fetchPokemonData from '@/utils/FetchData.js';

/** @typedef {import("../types/types").PokemonData} PokemonData */
/** @typedef {import("../types/types").PokeGameContextValue} PokeGameContextValue */

// Initialize the context with undefined, casting its type
// @ts-ignore: We know this will be populated by the Provider
const PokeGameContext = createContext(/** @type {PokeGameContextValue | undefined} */(undefined));

/**
 * Custom hook to use the PokeGameContext
 * @returns {PokeGameContextValue}
 */
export const usePokeGameContext = () => {
  const context = useContext(PokeGameContext);
  if (context === undefined) {
    throw new Error('usePokeGameContext must be used within a PokeGameProvider');
  }
  return context;
};

/**
 * The Provider component that wraps the application
 * @param {{children: React.ReactNode}} props
 */
export const PokeGameProvider = ({ children }) => {
  // @ts-ignore
  const [pokemonData, setPokemonData] = useState(/** @type {PokemonData[]} */([]));
  // @ts-ignore
  const [randPokeData, setRandPokeData] = useState(/** @type {PokemonData[][]} */([]));
  const [currentScore, setCurrentScore] = useState(0);
  // @ts-ignore
  const [highScoreList, setHighScoreList] = useState(/** @type {{name: string, score: number, date: string}[]} */([]));
  const [pokeLevel, setPokeLevel] = useState(1);
  const [selectedPokemon, setSelectedPokemon] = useState(/** @type {number[]} */([]));

  // Game Logic Functions

  /**
   * Resets the game state, updates the high score if applicable
   * Shuffles the data into matrix for next game
   */
  const resetGame = () => {
    updateHighScores(currentScore);
    setCurrentScore(0);
    setSelectedPokemon([]);
    setPokeLevel(1);
    // check to ensure we still have the pokemon data
    if (pokemonData.length > 0) {
      shufflePokeData(pokemonData);
    }
  };

  /**
   * checks the selected pokemon then updates the score and shuffles the pokemon
   * or resets the game if wrong
   * @param {PokemonData} pokemon
   * @returns {boolean} True if selection was correct, false if selection was already guessed
   */
  const checkSelectedPokemon = (pokemon) => {
    if (!selectedPokemon.includes(pokemon.id)) {
      setSelectedPokemon((prevSelected) => [...prevSelected, pokemon.id]);
      setCurrentScore(prevScore => prevScore + 1);
      shuffleOnClick();
      return true;
    } else {
      resetGame();
      return false;
    }
  };

  /**
   * Each level requires guessing 15 pokemon, so we check here if the level
   * is divisible by 15
   * if it is we update the level, reset the selected pokemon array for this level
   */
  const checkLevel = () => {
    if (currentScore > 0 && currentScore % 15 === 0) {
      setPokeLevel((prev) => prev + 1);
      setSelectedPokemon([]);
    }
  };

  // --- Shuffling/Data Preparation ---

  /**
   * Shuffle the pokemon in an array that is displayed
   * used when game first loads/initialized
   * used when a pokemon is clicked, in the shuffleOnClick function
   * @param {PokemonData[]} array
   * @returns {PokemonData[]}
   */
  const shuffleArray = (array) => {
    const newArray = array.slice();
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      // @ts-ignore
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  /**
   * Shuffles the set of displayed pokemon for the current level
   * Used when a pokemon is clicked on, after having been checked to see if 
   * correct
   */
  const shuffleOnClick = () => {
    const index = pokeLevel - 1;

    if (index >= 0 && index < randPokeData.length) {
      const currentLevelData = randPokeData[index];
      const shuffledLevelData = shuffleArray(currentLevelData);

      const newRandPokeData = [...randPokeData];
      newRandPokeData[index] = shuffledLevelData;

      setRandPokeData(newRandPokeData);
    }
  };

  /**
   * Shuffles all data and organizes it into sets of 15 for level progression
   * Shuffles the original array of pokemon data(objects feteched from poke api)
   * organizes it into sets of 15 for level progression
   * @param {PokemonData[]} data
   */
  const shufflePokeData = (data) => {
    const finalShuffled = shuffleArray(data);

    // Organize into sets of 15
    const organizedData = [];
    const totalPokemon = finalShuffled.length;
    const setSize = 15;

    const fullSetsCount = Math.ceil(totalPokemon / setSize);

    /*
     * for each set, 15, each create a slice(dynamic array) that is populated
     * with the indexs from the finalShuffled array of pokemon objects.
     * we get the indexes for each section of 15 in the finalShuffled array.
     * Then push that to organized data after using the slice() which returns
     * a copy of a section of an array.
     * This organizes our array into a 2d array, so we can query the level
     * we are on for the pertaining pokemon objects.
     */
    for (let i = 0; i < fullSetsCount; i++) {
      const startIndex = i * setSize;
      const endIndex = startIndex + setSize;
      organizedData.push(finalShuffled.slice(startIndex, endIndex));
    }

    // set the final 2d array to be used in the game.
    setRandPokeData(organizedData);
  };

  /**
     * @param {number} finalScore
     */
  const updateHighScores = (finalScore) => {
    if (finalScore > 0) {

      // create a new entry for the highscores list
      const newEntry = {
        // placeholder name....
        name: 'Player',
        score: finalScore,
        date: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };

      // add the new entry to the list then sort the list from highest to lowest
      setHighScoreList(prevList => {
        let newList = [...prevList, newEntry];
        newList.sort((a, b) => b.score - a.score);

        return newList;
      });
    }
  };

  // useEffects for lifecycle management

  // 1. Initial Data Fetch, runs on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        // @ts-ignore
        const detailedData = await fetchPokemonData();
        setPokemonData(detailedData);
      } catch (error) {
        console.error('Error fetching Pokemon data:', error);
      }
    };

    fetchData();
  }, []);

  // 2. Initial Shuffle, after successful fetch, this runs to kick off the game
  useEffect(() => {
    if (pokemonData.length > 0) {
      shufflePokeData(pokemonData);
    }
  }, [pokemonData]);

  // 3. Level Check, runs when the score changes
  useEffect(() => {
    checkLevel();
  }, [currentScore]);

  // The value object passed to the Provider.
  const contextValue = {
    pokemonData,
    randPokeData,
    currentScore,
    pokeLevel,
    checkSelectedPokemon,
    shuffleOnClick,
    resetGame,
    highScoreList
  };

  return (
    <PokeGameContext.Provider value={contextValue}>
      {children}
    </PokeGameContext.Provider>
  );
};

// Keep the game state and input rules together in this custom hook.
import { useState } from 'react';
import { checkGuess } from '../utils/checkGuess';

// Named constants make the game dimensions easy to adjust.
export const WORD_LENGTH = 5;
export const MAX_TURNS = 6;

export function useWordle(answer) {
  // Current row, in-progress entry, submitted guesses, and game result.
  const [turn, setTurn] = useState(0);
  const [currentGuess, setCurrentGuess] = useState('');
  const [guesses, setGuesses] = useState(Array(MAX_TURNS).fill(null));
  const [isCorrect, setIsCorrect] = useState(false);
  const [usedKeys, setUsedKeys] = useState({});

  // Add a character while the active entry has room.
  const addLetter = (letter) => {
    setCurrentGuess((previous) =>
      previous.length < WORD_LENGTH ? previous + letter : previous
    );
  };

  // Remove the most recently typed character.
  const removeLetter = () => {
    setCurrentGuess((previous) => previous.slice(0, -1));
  };

  // Check and save the current word when Enter is pressed.
  const submitGuess = () => {
    if (turn >= MAX_TURNS || isCorrect) return;
    if (currentGuess.length !== WORD_LENGTH) return;

    const formattedGuess = checkGuess(currentGuess, answer);

    // Copy the guesses array before updating its current slot.
    setGuesses((previousGuesses) => {
      const updatedGuesses = [...previousGuesses];
      updatedGuesses[turn] = formattedGuess;
      return updatedGuesses;
    });

    // Keep the strongest colour each letter has earned so far.
    setUsedKeys((previousKeys) => {
      const updatedKeys = { ...previousKeys };
      formattedGuess.forEach(({ letter, status }) => {
        const existingStatus = updatedKeys[letter];
        if (status === 'correct') {
          updatedKeys[letter] = 'correct';
        } else if (status === 'present' && existingStatus !== 'correct') {
          updatedKeys[letter] = 'present';
        } else if (status === 'absent' && !existingStatus) {
          updatedKeys[letter] = 'absent';
        }
      });
      return updatedKeys;
    });

    if (currentGuess === answer) {
      setIsCorrect(true);
    }

    setTurn((previousTurn) => previousTurn + 1);
    setCurrentGuess('');
  };

  // Handle Enter, Backspace, and letter key presses.
  const handleKeyup = (key) => {
    if (key === 'Enter') {
      submitGuess();
      return;
    }

    if (key === 'Backspace') {
      removeLetter();
      return;
    }

    // Ignore keys that are not single alphabetic characters.
    if (/^[a-zA-Z]$/.test(key)) {
      addLetter(key.toLowerCase());
    }
  };

  return { turn, currentGuess, guesses, isCorrect, usedKeys, handleKeyup };
}

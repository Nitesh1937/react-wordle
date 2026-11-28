// The main component brings together the board, game rules, and keyboard.
import { useState, useEffect } from 'react';
import Board from './components/Board';
import Keyboard from './components/Keyboard';
import { useWordle, MAX_TURNS } from './hooks/useWordle';
import { getRandomWord } from './data/words';
import './App.css';

export default function App() {
  // Keep the answer in state so a new game can choose another word.
  const [answer, setAnswer] = useState(() => getRandomWord());

  // Get the current game details and the shared key handler from our hook.
  const { turn, currentGuess, guesses, isCorrect, usedKeys, handleKeyup } =
    useWordle(answer);

  // Finish when the answer is found or all available rows have been used.
  const isGameOver = isCorrect || turn >= MAX_TURNS;

  // Listen for key presses on the physical keyboard.
  useEffect(() => {
    if (isGameOver) return;

    const onKeyDown = (event) => handleKeyup(event.key);
    window.addEventListener('keydown', onKeyDown);

    // Remove the listener before it is added again or the component is removed.
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyup, isGameOver]);

  // Choose another answer and restart the game.
  const handlePlayAgain = () => {
    setAnswer(getRandomWord());
    window.location.reload();
  };

  return (
    <div className="app">
      <h1>React Wordle</h1>
      <p className="subtitle">Find the 5-letter word in 6 attempts.</p>

      <Board guesses={guesses} currentGuess={currentGuess} turn={turn} />

      {isGameOver && (
        <div className="message">
          {isCorrect ? (
            <p className="win">🎉 You found it! The word was "{answer}".</p>
          ) : (
            <p className="lose">😢 No attempts remain. The word was "{answer}".</p>
          )}
          <button className="play-again" onClick={handlePlayAgain}>
            Play Again
          </button>
        </div>
      )}

      <Keyboard usedKeys={usedKeys} onKeyPress={handleKeyup} />
    </div>
  );
}

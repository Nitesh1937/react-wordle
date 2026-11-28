// Render the six guess rows and show the player's current entry in its row.
import { MAX_TURNS, WORD_LENGTH } from '../hooks/useWordle';

export default function Board({ guesses, currentGuess, turn }) {
  return (
    <div className="board">
      {Array.from({ length: MAX_TURNS }, (_, rowIndex) => {
        const submittedGuess = guesses[rowIndex];
        const isCurrentRow = rowIndex === turn && !submittedGuess;
        const letters = submittedGuess
          ? submittedGuess.map(({ letter }) => letter)
          : isCurrentRow
            ? [...currentGuess]
            : [];

        return (
          <div className="row" key={rowIndex}>
            {Array.from({ length: WORD_LENGTH }, (_, columnIndex) => {
              const result = submittedGuess?.[columnIndex];
              const letter = letters[columnIndex] ?? '';
              const className = ['tile', result?.status, letter ? 'filled' : '']
                .filter(Boolean)
                .join(' ');

              return (
                <div className={className} key={columnIndex}>
                  {letter}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

// Compare a guess with the answer and assign a colour to each character.
export function checkGuess(guess, answer) {
  const guessLetters = guess.split('');
  const answerLetters = answer.split('');
  const result = guessLetters.map((letter) => ({ letter, status: 'absent' }));

  // Count answer letters so repeated characters are only matched once each.
  const letterCounts = {};
  for (const letter of answerLetters) {
    letterCounts[letter] = (letterCounts[letter] || 0) + 1;
  }

  // First identify exact letter-and-position matches.
  for (let index = 0; index < guessLetters.length; index += 1) {
    if (guessLetters[index] === answerLetters[index]) {
      result[index].status = 'correct';
      letterCounts[guessLetters[index]] -= 1;
    }
  }

  // Then mark misplaced letters when an unmatched copy is still available.
  for (let index = 0; index < guessLetters.length; index += 1) {
    if (result[index].status === 'correct') continue;

    const letter = guessLetters[index];
    if (letterCounts[letter] > 0) {
      result[index].status = 'present';
      letterCounts[letter] -= 1;
    }
  }

  return result;
}

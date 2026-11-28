// Show the on-screen keys and their best-known letter status.
const KEY_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

export default function Keyboard({ usedKeys, onKeyPress }) {
  const renderKey = (key, extraClass = '') => {
    const status = usedKeys[key] ?? '';

    return (
      <button
        key={key}
        className={`key ${extraClass} ${status}`.trim()}
        onClick={() => onKeyPress(key)}
      >
        {key}
      </button>
    );
  };

  return (
    <div className="keyboard">
      {KEY_ROWS.map((row, index) => (
        <div className="keyboard-row" key={row}>
          {index === 2 && renderKey('Enter', 'wide')}
          {[...row].map((letter) => renderKey(letter))}
          {index === 2 && renderKey('Backspace', 'wide')}
        </div>
      ))}
    </div>
  );
}

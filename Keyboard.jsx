const keyboardRows = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM"
];

function Keyboard({ onKeyPress, keyStatuses }) {
  return (
    <div className="keyboard">
      {keyboardRows.map((row, rowIndex) => (
        <div className="keyboard-row" key={rowIndex}>
          {row.split("").map((letter) => (
            <button
              key={letter}
              className={`key ${keyStatuses[letter] || ""}`}
              onClick={() => onKeyPress(letter)}
            >
              {letter}
            </button>
          ))}

          {rowIndex === 2 && (
            <>
              <button
                className="key wide-key"
                onClick={() => onKeyPress("ENTER")}
              >
                ENTER
              </button>

              <button
                className="key wide-key"
                onClick={() => onKeyPress("BACKSPACE")}
              >
                ⌫
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;
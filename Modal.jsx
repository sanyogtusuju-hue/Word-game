function Modal({ gameStatus, solutionWord, onRestart }) {
  if (gameStatus === "IN_PROGRESS") {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>
          {gameStatus === "WON"
            ? "🎉 You Won!"
            : "Game Over!"}
        </h2>

        <p>
          The correct word was: <strong>{solutionWord}</strong>
        </p>

        <button onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
}

export default Modal;
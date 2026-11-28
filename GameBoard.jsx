import Row from "./Row";

function GameBoard({
  currentGuess,
  pastGuesses,
  evaluations
}) {
  return (
    <div className="game-board">
      {Array.from({ length: 6 }).map((_, rowIndex) => {
        let letters = "";
        let statuses = [];

        if (rowIndex < pastGuesses.length) {
          letters = pastGuesses[rowIndex];
          statuses = evaluations[rowIndex];
        } else if (rowIndex === pastGuesses.length) {
          letters = currentGuess;
        }

        return (
          <Row
            key={rowIndex}
            letters={letters}
            statuses={statuses}
          />
        );
      })}
    </div>
  );
}

export default GameBoard;
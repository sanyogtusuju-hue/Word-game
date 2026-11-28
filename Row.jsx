import Tile from "./Tile";

function Row({ letters, statuses }) {
  return (
    <div className="row">
      {Array.from({ length: 5 }).map((_, index) => (
        <Tile
          key={index}
          letter={letters[index] || ""}
          status={statuses[index] || ""}
        />
      ))}
    </div>
  );
}

export default Row;
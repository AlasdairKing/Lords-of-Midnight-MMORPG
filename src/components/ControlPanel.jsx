export default function ControlPanel({ onTurnLeft, onTurnRight, onMoveForward, onMoveBackward }) {
  return (
    <section className="control-panel" aria-label="Landscape controls">
      <button type="button" className="control-button forward" onClick={onMoveForward}>
        Forward
      </button>
      <div className="control-row">
        <button type="button" className="control-button" onClick={onTurnLeft}>
          Turn left
        </button>
        <button type="button" className="control-button" onClick={onTurnRight}>
          Turn right
        </button>
      </div>
      <button type="button" className="control-button backward" onClick={onMoveBackward}>
        Back
      </button>
    </section>
  );
}

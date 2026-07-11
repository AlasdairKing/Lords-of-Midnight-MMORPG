import { useCallback, useEffect, useRef } from 'react';
import { drawLandscape } from '../game/landscaping.js';

const CANVAS_WIDTH = 960;
const CANVAS_HEIGHT = 540;

export default function LandscapeView({ x, y, direction, onTurnLeft, onTurnRight, onMoveForward, onMoveBackward }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    drawLandscape(ctx, CANVAS_WIDTH, CANVAS_HEIGHT, x, y, direction);
  }, [x, y, direction]);

  const handleCanvasClick = useCallback(
    (event) => {
      const canvas = canvasRef.current;
      if (!canvas) {
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      const clickY = event.clientY - rect.top;
      const widthThird = canvas.clientWidth / 3;
      const heightThird = canvas.clientHeight / 3;

      if (clickY < heightThird) {
        onMoveForward();
      } else if (clickY > 2 * heightThird) {
        onMoveBackward();
      } else if (clickX < widthThird) {
        onTurnLeft();
      } else if (clickX > 2 * widthThird) {
        onTurnRight();
      }
    },
    [onMoveBackward, onMoveForward, onTurnLeft, onTurnRight],
  );

  return (
    <div className="landscape-frame">
      <canvas
        ref={canvasRef}
        className="landscape-canvas"
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        onClick={handleCanvasClick}
        aria-label="Icemark landscape view"
      />
      <div className="canvas-hint" aria-hidden="true">
        <span className="hint-top">Forward</span>
        <span className="hint-left">Turn left</span>
        <span className="hint-right">Turn right</span>
        <span className="hint-bottom">Back</span>
      </div>
    </div>
  );
}

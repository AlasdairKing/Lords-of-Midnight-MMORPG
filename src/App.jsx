import { useCallback, useEffect, useState } from 'react';
import ControlPanel from './components/ControlPanel.jsx';
import LandscapeView from './components/LandscapeView.jsx';
import StatusBar from './components/StatusBar.jsx';
import {
  DIR_X,
  DIR_Y,
  MAX_X,
  MAX_Y,
  MIN_X,
  MIN_Y,
  START_DIRECTION,
  START_X,
  START_Y,
} from './game/constants.js';
import { canEnter } from './game/map.js';
import './App.css';

function clampPosition(x, y) {
  return {
    x: Math.min(Math.max(x, MIN_X), MAX_X),
    y: Math.min(Math.max(y, MIN_Y), MAX_Y),
  };
}

export default function App() {
  const [player, setPlayer] = useState({
    x: START_X,
    y: START_Y,
    direction: START_DIRECTION,
  });

  const turnLeft = useCallback(() => {
    setPlayer((current) => ({
      ...current,
      direction: (current.direction + 7) % 8,
    }));
  }, []);

  const turnRight = useCallback(() => {
    setPlayer((current) => ({
      ...current,
      direction: (current.direction + 1) % 8,
    }));
  }, []);

  const moveForward = useCallback(() => {
    setPlayer((current) => {
      const nextX = current.x + DIR_X[current.direction];
      const nextY = current.y + DIR_Y[current.direction];
      if (!canEnter(nextX, nextY)) {
        return current;
      }
      return { ...current, x: nextX, y: nextY };
    });
  }, []);

  const moveBackward = useCallback(() => {
    setPlayer((current) => {
      const nextX = current.x - DIR_X[current.direction];
      const nextY = current.y - DIR_Y[current.direction];
      if (!canEnter(nextX, nextY)) {
        return current;
      }
      return { ...current, x: nextX, y: nextY };
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const actions = {
        ArrowLeft: turnLeft,
        ArrowRight: turnRight,
        ArrowUp: moveForward,
        ArrowDown: moveBackward,
      };

      const action = actions[event.key];
      if (action) {
        event.preventDefault();
        action();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveBackward, moveForward, turnLeft, turnRight]);

  const position = clampPosition(player.x, player.y);

  return (
    <main className="app">
      <header className="app-header">
        <h1>Lords of Midnight</h1>
        <p className="subtitle">Version 1 — Look around the Icemark</p>
      </header>

      <LandscapeView
        x={position.x}
        y={position.y}
        direction={player.direction}
        onTurnLeft={turnLeft}
        onTurnRight={turnRight}
        onMoveForward={moveForward}
        onMoveBackward={moveBackward}
      />

      <StatusBar x={position.x} y={position.y} direction={player.direction} />
      <ControlPanel
        onTurnLeft={turnLeft}
        onTurnRight={turnRight}
        onMoveForward={moveForward}
        onMoveBackward={moveBackward}
      />
    </main>
  );
}

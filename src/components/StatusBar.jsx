import { DIRECTIONS, TERRAIN_TYPES } from '../game/constants.js';
import { getLocationName, getTerrain } from '../game/map.js';

export default function StatusBar({ x, y, direction }) {
  const terrain = getTerrain(x, y);
  const terrainInfo = TERRAIN_TYPES[terrain] ?? TERRAIN_TYPES.a;
  const locationName = getLocationName(x, y);
  const lookX = x + [0, 1, 1, 1, 0, -1, -1, -1][direction];
  const lookY = y + [-1, -1, 0, 1, 1, 1, 0, -1][direction];
  const aheadName = getLocationName(lookX, lookY);

  return (
    <section className="status-bar">
      <p className="status-lord">Luxor the Moonprince</p>
      <p className="status-text">
        He stands {terrainInfo.joinword} {locationName}, looking {DIRECTIONS[direction].toLowerCase()} to{' '}
        {aheadName}.
      </p>
      <p className="status-coords">
        Position {x}, {y}
      </p>
    </section>
  );
}

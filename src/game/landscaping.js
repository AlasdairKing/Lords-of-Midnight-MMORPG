import { DIR_X, DIR_Y, TERRAIN_SCALE, TERRAIN_TYPES } from './constants.js';
import { getTerrain } from './map.js';
import { drawTerrainFeature } from './terrainRenderer.js';

export function drawLandscape(ctx, width, height, x, y, direction) {
  const baseMaxWidth = width / 3;
  const horizonY = height / 3;

  drawSky(ctx, width, horizonY);
  drawGround(ctx, width, height, horizonY);

  const cells = collectVisibleCells(x, y, direction);

  for (const cell of cells) {
    const terrain = getTerrain(cell.x, cell.y);
    const terrainInfo = TERRAIN_TYPES[terrain];
    if (!terrainInfo || terrainInfo.hidden) {
      continue;
    }

    const maxWidth = baseMaxWidth * (TERRAIN_SCALE[terrain] ?? 1);
    const featureWidth = maxWidth / cell.step;
    const screenX = width / 2 + (baseMaxWidth * cell.offset) / cell.step;
    const screenY = horizonY + height / 4 / 2 ** (cell.step - 1);

    drawTerrainFeature(ctx, terrain, screenX, screenY, featureWidth, cell.step);
  }
}

function collectVisibleCells(x, y, direction) {
  const cells = [];
  const yVista = 6;
  const xVista = 10;

  if (direction % 2 === 0) {
    for (let step = yVista; step >= 1; step -= 1) {
      for (let offset = -xVista; offset <= xVista; offset += 1) {
        const offsetX = -DIR_Y[direction];
        const offsetY = DIR_X[direction];
        const dx = DIR_X[direction] * step + offsetX * offset;
        const dy = DIR_Y[direction] * step + offsetY * offset;
        cells.push({
          x: Math.round(x + dx),
          y: Math.round(y + dy),
          step,
          offset,
        });
      }
    }
  } else {
    for (let step = yVista; step >= 1; step -= 1) {
      for (let offset = 0; offset <= xVista; offset += 1) {
        const offsetX = DIR_X[direction];
        const offsetY = DIR_Y[direction];
        cells.push({
          x: Math.round(x + offsetX * step - offsetX * offset),
          y: Math.round(y + offsetY * step),
          step,
          offset: offsetX * offsetY * offset,
        });
        cells.push({
          x: Math.round(x + offsetX * step),
          y: Math.round(y + offsetY * step - offsetY * offset),
          step,
          offset: -offsetX * offsetY * offset,
        });
      }
    }
  }

  return cells;
}

function drawSky(ctx, width, horizonY) {
  const gradient = ctx.createLinearGradient(0, 0, 0, horizonY);
  gradient.addColorStop(0, '#0a0a6e');
  gradient.addColorStop(0.55, '#1010b8');
  gradient.addColorStop(1, '#0000d8');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, horizonY);
}

function drawGround(ctx, width, height, horizonY) {
  ctx.fillStyle = '#f4f0e6';
  ctx.fillRect(0, horizonY, width, height - horizonY);
}

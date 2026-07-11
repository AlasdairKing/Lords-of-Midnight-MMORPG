const PALETTE = {
  ink: '#0b0b0b',
  mountain: '#4a4a52',
  mountainLight: '#6a6a74',
  forest: '#1f4a2d',
  forestLight: '#2f6a42',
  citadel: '#3a3a44',
  citadelLight: '#5a5a66',
  tower: '#2a2a32',
  towerLight: '#4a4a56',
  downs: '#7a8a4a',
  downsLight: '#9aaa62',
  lake: '#1a4a8a',
  lakeLight: '#2a6ab8',
  waste: '#c8d8e8',
  wasteLight: '#e8f0f8',
  ruin: '#5a4a3a',
  snow: '#d8e8f8',
  snowLight: '#f0f8ff',
  henge: '#5a5a48',
  village: '#6a5a42',
  keep: '#3a3a40',
  cavern: '#2a2a30',
  lith: '#4a4a50',
};

function silhouette(ctx, x, bottomY, width, height, fill, stroke = PALETTE.ink) {
  const left = x - width / 2;
  const top = bottomY - height;
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = Math.max(1, width / 80);
  ctx.beginPath();
  ctx.moveTo(left, bottomY);
  ctx.lineTo(left, top);
  ctx.lineTo(left + width, top);
  ctx.lineTo(left + width, bottomY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function mountainRange(ctx, x, bottomY, width, height, step) {
  const peaks = Math.max(2, 4 - Math.floor(step / 2));
  const left = x - width / 2;
  ctx.fillStyle = PALETTE.mountain;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = Math.max(1, width / 70);
  ctx.beginPath();
  ctx.moveTo(left, bottomY);
  for (let i = 0; i <= peaks; i += 1) {
    const px = left + (width / peaks) * i;
    const peakHeight = height * (0.55 + (i % 2) * 0.35);
    ctx.lineTo(px, bottomY - peakHeight);
  }
  ctx.lineTo(left + width, bottomY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.mountainLight;
  ctx.beginPath();
  ctx.moveTo(left + width * 0.15, bottomY);
  ctx.lineTo(left + width * 0.28, bottomY - height * 0.75);
  ctx.lineTo(left + width * 0.4, bottomY);
  ctx.closePath();
  ctx.fill();
}

function forestLine(ctx, x, bottomY, width, height) {
  const trees = Math.max(4, Math.floor(width / 18));
  const left = x - width / 2;
  ctx.fillStyle = PALETTE.forest;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = Math.max(1, width / 90);
  ctx.beginPath();
  ctx.moveTo(left, bottomY);
  for (let i = 0; i <= trees; i += 1) {
    const px = left + (width / trees) * i;
    const treeTop = bottomY - height * (0.45 + (i % 3) * 0.18);
    ctx.lineTo(px + width / trees / 2, treeTop);
    ctx.lineTo(px + width / trees, bottomY);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function towerShape(ctx, x, bottomY, width, height) {
  const baseW = width * 0.7;
  const towerH = height * 0.85;
  silhouette(ctx, x, bottomY, baseW, towerH * 0.65, PALETTE.tower);
  silhouette(ctx, x, bottomY - towerH * 0.45, baseW * 0.45, towerH * 0.55, PALETTE.towerLight);

  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(x - baseW * 0.08, bottomY - towerH * 0.35, baseW * 0.16, baseW * 0.16);
}

function citadelShape(ctx, x, bottomY, width, height) {
  silhouette(ctx, x, bottomY, width, height * 0.55, PALETTE.citadel);
  const turrets = 3;
  const left = x - width / 2;
  for (let i = 0; i < turrets; i += 1) {
    const tx = left + (width / (turrets + 1)) * (i + 1);
    silhouette(ctx, tx, bottomY - height * 0.2, width / 5, height * 0.55, PALETTE.citadelLight);
  }
}

function lakeShape(ctx, x, bottomY, width, height) {
  const h = height * 0.35;
  ctx.fillStyle = PALETTE.lake;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = Math.max(1, width / 80);
  ctx.beginPath();
  ctx.ellipse(x, bottomY - h / 2, width / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.lakeLight;
  ctx.beginPath();
  ctx.ellipse(x - width * 0.15, bottomY - h * 0.65, width / 8, h / 8, 0, 0, Math.PI * 2);
  ctx.fill();
}

function wasteShape(ctx, x, bottomY, width, height) {
  mountainRange(ctx, x, bottomY, width, height * 0.55, 6);
  ctx.fillStyle = 'rgba(232, 240, 248, 0.55)';
  ctx.fillRect(x - width / 2, bottomY - height * 0.2, width, height * 0.2);
}

function ruinShape(ctx, x, bottomY, width, height) {
  const left = x - width / 2;
  ctx.fillStyle = PALETTE.ruin;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = Math.max(1, width / 80);
  ctx.beginPath();
  ctx.moveTo(left, bottomY);
  ctx.lineTo(left + width * 0.2, bottomY - height * 0.8);
  ctx.lineTo(left + width * 0.45, bottomY - height * 0.35);
  ctx.lineTo(left + width * 0.7, bottomY - height);
  ctx.lineTo(left + width, bottomY - height * 0.25);
  ctx.lineTo(left + width, bottomY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function keepShape(ctx, x, bottomY, width, height) {
  silhouette(ctx, x, bottomY, width, height * 0.6, PALETTE.keep);
  silhouette(ctx, x - width * 0.22, bottomY - height * 0.25, width * 0.28, height * 0.45, PALETTE.citadelLight);
  silhouette(ctx, x + width * 0.22, bottomY - height * 0.25, width * 0.28, height * 0.45, PALETTE.citadelLight);
}

function snowhallShape(ctx, x, bottomY, width, height) {
  const left = x - width / 2;
  ctx.fillStyle = PALETTE.snow;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = Math.max(1, width / 80);
  ctx.beginPath();
  ctx.moveTo(left, bottomY);
  ctx.lineTo(x, bottomY - height);
  ctx.lineTo(left + width, bottomY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function hengeShape(ctx, x, bottomY, width, height) {
  const stones = 5;
  const left = x - width / 2;
  for (let i = 0; i < stones; i += 1) {
    const sx = left + (width / stones) * i + width / stones / 4;
    silhouette(ctx, sx, bottomY, width / stones / 2, height * (0.45 + (i % 2) * 0.2), PALETTE.henge);
  }
}

function villageShape(ctx, x, bottomY, width, height) {
  const huts = 4;
  const left = x - width / 2;
  for (let i = 0; i < huts; i += 1) {
    const hx = left + (width / huts) * i + width / huts / 3;
    silhouette(ctx, hx, bottomY, width / huts / 1.5, height * 0.35, PALETTE.village);
  }
}

function downsShape(ctx, x, bottomY, width, height) {
  ctx.fillStyle = PALETTE.downs;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = Math.max(1, width / 90);
  ctx.beginPath();
  ctx.moveTo(x - width / 2, bottomY);
  ctx.quadraticCurveTo(x, bottomY - height * 0.45, x + width / 2, bottomY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function cavernShape(ctx, x, bottomY, width, height) {
  mountainRange(ctx, x, bottomY, width, height * 0.75, 4);
  ctx.fillStyle = PALETTE.cavern;
  ctx.beginPath();
  ctx.moveTo(x - width * 0.12, bottomY);
  ctx.lineTo(x, bottomY - height * 0.28);
  ctx.lineTo(x + width * 0.12, bottomY);
  ctx.closePath();
  ctx.fill();
}

function lithShape(ctx, x, bottomY, width, height) {
  silhouette(ctx, x, bottomY, width * 0.25, height, PALETTE.lith);
  silhouette(ctx, x - width * 0.2, bottomY, width * 0.18, height * 0.7, PALETTE.lith);
  silhouette(ctx, x + width * 0.2, bottomY, width * 0.18, height * 0.8, PALETTE.lith);
}

const DRAWERS = {
  '0': mountainRange,
  '1': citadelShape,
  '2': forestLine,
  '3': hengeShape,
  '4': towerShape,
  '5': villageShape,
  '6': downsShape,
  '7': keepShape,
  '8': snowhallShape,
  '9': lakeShape,
  a: wasteShape,
  b: ruinShape,
  c: lithShape,
  d: cavernShape,
};

export function drawTerrainFeature(ctx, terrain, x, bottomY, width, step) {
  const height = width * 0.55;
  const drawer = DRAWERS[terrain];
  if (drawer) {
    drawer(ctx, x, bottomY, width, height, step);
  }
}

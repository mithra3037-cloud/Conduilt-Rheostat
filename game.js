"use strict";

const canvas = document.getElementById("gameCanvas");
const context = canvas.getContext("2d");
const statusText = document.getElementById("gameStatus");

let viewportWidth = 0;
let viewportHeight = 0;
let devicePixelRatio = 1;
let lastFrameTime = performance.now();

function resizeCanvas() {
  viewportWidth = window.innerWidth;
  viewportHeight = window.innerHeight;
  devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.round(viewportWidth * devicePixelRatio);
  canvas.height = Math.round(viewportHeight * devicePixelRatio);
  canvas.style.width = `${viewportWidth}px`;
  canvas.style.height = `${viewportHeight}px`;

  context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function drawBackground(timestamp) {
  const gradient = context.createRadialGradient(
    viewportWidth * 0.5,
    viewportHeight * 0.48,
    0,
    viewportWidth * 0.5,
    viewportHeight * 0.48,
    Math.max(viewportWidth, viewportHeight) * 0.75
  );
  gradient.addColorStop(0, "#151a27");
  gradient.addColorStop(0.55, "#0d1018");
  gradient.addColorStop(1, "#090b12");

  context.fillStyle = gradient;
  context.fillRect(0, 0, viewportWidth, viewportHeight);

  context.save();
  context.globalAlpha = 0.12;
  context.strokeStyle = "#738095";
  context.lineWidth = 1;

  const gridSize = 48;
  const offset = (timestamp * 0.008) % gridSize;

  for (let x = -gridSize + offset; x < viewportWidth + gridSize; x += gridSize) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, viewportHeight);
    context.stroke();
  }

  for (let y = -gridSize + offset; y < viewportHeight + gridSize; y += gridSize) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(viewportWidth, y);
    context.stroke();
  }
  context.restore();
}

function render(timestamp) {
  drawBackground(timestamp);

  const deltaTime = (timestamp - lastFrameTime) / 1000;
  lastFrameTime = timestamp;

  // Reserved for game entities and simulation updates.
  if (deltaTime > 0) {
    statusText.textContent = "CANVAS ACTIVE";
  }

  requestAnimationFrame(render);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
requestAnimationFrame(render);

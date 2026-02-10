// src/index.ts

import { getRandomColor, getRandomColorWithHue } from "./colours";
import { EasingType } from "./curves";
import { Emitter } from "./emitter";

// Grab the canvas element from the HTML page
const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;

if (!ctx) {
  throw new Error("2D context not supported or canvas already initialized");
}

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let emitter: Emitter;

function setup() {
  emitter = new Emitter(3000, 50000, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 1;
    return {
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      lifespan: 10,
      color: getRandomColorWithHue(60),
      size: 6,
      drag: 0.97,
      opacityEasing: EasingType.EaseOut,
    };
  });
  emitter.setPosition(canvas.width / 2, canvas.height / 2);
}

// Draw function
function draw(delta: number) {
  // Clear the canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  emitter.draw(ctx);

  // draw fps on screen
  ctx.fillStyle = "black";
  ctx.font = "16px monospace";
  ctx.fillText(`FPS: ${Math.round(1 / delta)}`, 20, 20);
}

let lastTimestamp = 0;

// Update function
function update(timestamp: number) {
  const delta = (timestamp - lastTimestamp) / 1000; // Convert to seconds
  lastTimestamp = timestamp;

  // Update logic here
  emitter.update(delta);

  // Call draw function
  draw(delta);

  // Request the next frame
  requestAnimationFrame(update);
}

// capture mouse position
canvas.addEventListener("mousemove", (e) => {
  // calculate the mouse position in canvas-relative coordinates
  const rect = canvas.getBoundingClientRect();
  const x = (e.clientX / rect.width) * canvas.width;
  const y = (e.clientY / rect.height) * canvas.height;
  emitter.setPosition(x, y);
});

document.addEventListener("resize", () => {
  // set the canvas size to the window size when the window is resized
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

document.addEventListener("keydown", (e) => {
  if (e.key === "d") {
    emitter.toggleDebugMode();
  }
});

setup();

// Start the update loop
update(1);

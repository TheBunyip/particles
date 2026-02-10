// make 20 random colours in a table

const colours = [
  "#ff0000",
  "#ff8000",
  "#ffff00",
  "#80ff00",
  "#00ff00",
  "#00ff80",
  "#00ffff",
  "#0080ff",
  "#0000ff",
  "#8000ff",
  "#ff00ff",
  "#ff0080",
  "#ff0040",
  "#ff0080",
  "#ff00c0",
  "#ff00ff",
  "#ff40ff",
  "#ff80ff",
  "#ffc0ff",
  "#ffffff",
];

export function getRandomColor() {
  return colours[Math.floor(Math.random() * colours.length)];
}

// get a random colour with a specific hue
export function getRandomColorWithHue(hue: number) {
  return `hsl(${hue}, ${Math.random() * 100}%, ${Math.random() * 100}%)`;
}

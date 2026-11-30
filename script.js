const MAX_SQUARES = 100;
const container = document.querySelector("#container");

function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(size) {
  for (let i = 0; i < size; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    container.appendChild(row);

    for (let j = 0; j < size; j++) {
      const square = document.createElement("div");
      square.classList.add("square");
      row.appendChild(square);
      let hits = 0;
      square.addEventListener("mouseenter", () => {
        square.style.backgroundColor = randomColor();
        hits = Math.min(hits + 1, 10);
        square.style.opacity = hits / 10;
      });
    }
  }
}

createGrid(16);

const button = document.querySelector("button");
button.addEventListener("click", () => {
  const input = prompt(`Enter the number of squares per side (at most ${MAX_SQUARES}):`);
  if (input === null) return;
  const size = Number(input);
  if (!Number.isInteger(size) || size < 1 || size > MAX_SQUARES) {
    alert(`Please enter a whole number from 1 to ${MAX_SQUARES}.`);
    return;
  }
  container.replaceChildren();
  createGrid(size);
});

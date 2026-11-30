const MAX_SQUARES = 100
const container = document.querySelector("#container");

function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function createGrid (size) {
  for (let i = 0; i < size; i++) {
    let row = document.createElement("div");
    row.classList.add("row");
    container.appendChild(row);

    for (let j = 0; j < size; j++) {
      let square = document.createElement("div");
      square.classList.add("square");
      row.appendChild(square);
      square.addEventListener("mouseenter", () => {
        square.style.backgroundColor = randomColor();
      });
    }
  }
}

createGrid(4);

button = document.querySelector("button");
button.addEventListener("click", () => {
  size = +prompt(`Enter the number of squares per side (at most ${MAX_SQUARES}):`);
  size = Math.min(MAX_SQUARES, size);
  // Remove all the children except the button
  if (container.firstElementChild) {
    container.replaceChildren(container.firstElementChild);
  }
  createGrid(size);
});
let size = 5;
let diamond = "";

for (let i = 0; i < size; i++) {
  for (let j = 0; j < size - i - 1; j++) {
    diamond += " ";
  }
  for (let k = 0; k < 2 * i + 1; k++) {
    diamond += "*";
  }
  diamond += "\n";
}

for (let i = size - 2; i >= 0; i--) {
  for (let j = 0; j < size - i - 1; j++) {
    diamond += " ";
  }
  for (let k = 0; k < 2 * i + 1; k++) {
    diamond += "*";
  }
  diamond += "\n";
}

console.log(diamond);


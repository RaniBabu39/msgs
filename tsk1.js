// Line 1
let line1 = '*';
console.log(line1);

// Line 2
let line2 = '';
for (let i = 0; i < 6; i++) {
  line2 += (i === 0 || i === 5) ? '*' : ' ';
}
console.log(line2);

// Line 3
let line3 = '';
for (let i = 0; i < 10; i++) {
  line3 += (i === 0 || i === 9) ? '*' : ' ';
}
console.log(line3);

// Line 4
let line4 = '';
for (let i = 0; i < 14; i++) {
  line4 += (i === 0 || i === 13) ? '*' : ' ';
}
console.log(line4);

// Line 5
let line5 = '';
for (let i = 0; i < 18; i++) {
  if (i === 0 || i === 4 || i === 9 || i === 14) {
    line5 += '*';
  } else {
    line5 += ' ';
  }
}
console.log(line5);

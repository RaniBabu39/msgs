let rows = 6; // Number of rows in the pattern

for (let i = 1; i <= rows; i++) {
    let output = '';
    // Add spaces before stars
    for (let s = 1; s <= rows - i; s++) {
        output += ' ';
    }
    // Add stars
    for (let j = 1; j <= 2 * i - 1; j++) {
        // For the last row, print all stars
        if (i === rows) {
            output += '*';
        } else {
            // For other rows, print stars only at the beginning and end of the row
            if (j === 1 || j === 2 * i - 1) {
                output += '*';
            } else {
                output += ' ';
            }
        }
    }
    console.log(output);
}
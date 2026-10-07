const fs = require('fs');
const { parseInput, runGenerations, formatOutput } = require('./game');

function main() {
    try {
        const inputData = fs.readFileSync('input.txt', 'utf8');
        const { generations, rows, cols, grid } = parseInput(inputData);
        
        const finalGrid = runGenerations(grid, rows, cols, generations);
        
        fs.writeFileSync('output.txt', formatOutput(finalGrid));
        console.log('Результат у output.txt');
    } catch (error) {
        console.error('Помилка:', error.message);
    }
}

main();
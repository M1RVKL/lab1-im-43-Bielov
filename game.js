const ALIVE = 'X';
const DEAD = '.';
// test change
function countNeighbors(grid, r, c, rows, cols) {
    let count = 0;
    for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
            if (i === 0 && j === 0) continue;
            
            const wrapR = ((r + i) % rows + rows) % rows;
            const wrapC = ((c + j) % cols + cols) % cols;
            
            if (grid[wrapR][wrapC] === ALIVE) {
                count++;
            }
        }
    }
    return count;
}

function getNextCellState(grid, r, c, rows, cols) {
    const isAlive = grid[r][c] === ALIVE;
    const neighbors = countNeighbors(grid, r, c, rows, cols);

    if (!isAlive && neighbors === 3) {
        return ALIVE;
    }
    if (isAlive && (neighbors === 2 || neighbors === 3)) {
        return ALIVE;
    }
    return DEAD;
}

function getNextGridState(grid, rows, cols) {
    const nextGrid = Array.from({ length: rows }, () => Array(cols).fill(DEAD));
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            nextGrid[r][c] = getNextCellState(grid, r, c, rows, cols);
        }
    }
    return nextGrid;
}

function runGenerations(grid, rows, cols, generations) {
    let currentGrid = grid;
    for (let i = 0; i < generations; i++) {
        currentGrid = getNextGridState(currentGrid, rows, cols);
    }
    return currentGrid;
}

function parseInput(input) {
    const lines = input.trim().split('\n').map(l => l.trim()).filter(l => l !== '');
    const generations = parseInt(lines[0], 10);
    const [rows, cols] = lines[1].split(' ').map(Number);
    const grid = lines.slice(2).map(line => line.split(''));
    return { generations, rows, cols, grid };
}

function formatOutput(grid) {
    return grid.map(row => row.join('')).join('\n');
}

module.exports = {
    countNeighbors,
    getNextCellState,
    getNextGridState,
    runGenerations,
    parseInput,
    formatOutput
};
const {
    countNeighbors,
    getNextCellState,
    parseInput,
    runGenerations,
    formatOutput
} = require('./game');

describe('Game of Life', () => {

    describe('Підрахунок сусідів та замкнена поверхня', () => {
        const testGrid = [
            ['.', 'X', '.'],
            ['X', '.', '.'],
            ['.', '.', 'X']
        ];
        const rows = 3;
        const cols = 3;

        test('правильно обробляє лівий край поля, звертаючись до правого', () => {
            expect(countNeighbors(testGrid, 1, 0, rows, cols)).toBe(2);
        });

        test('правильно обробляє кутові клітини (перехрестя верх/низ та ліво/право)', () => {
            expect(countNeighbors(testGrid, 0, 0, rows, cols)).toBe(3);
        });
    });

    describe('Правила Conway', () => {
        const rulesGrid = [
            ['.', '.', '.', '.', '.'],
            ['.', '.', 'X', '.', '.'],
            ['.', '.', 'X', '.', '.'],
            ['.', '.', 'X', '.', '.'],
            ['.', '.', '.', '.', '.']
        ];

        test('мертва клітина з 3 сусідами стає живою', () => {
            expect(getNextCellState(rulesGrid, 2, 1, 5, 5)).toBe('X');
        });

        test('жива клітина з 2 або 3 сусідами виживає', () => {
            expect(getNextCellState(rulesGrid, 2, 2, 5, 5)).toBe('X');
        });

        test('жива клітина з < 2 сусідами вмирає', () => {
            expect(getNextCellState(rulesGrid, 1, 2, 5, 5)).toBe('.');
        });

        test('жива клітина з > 3 сусідами вмирає', () => {
            const overpopGrid = [
                ['.', '.', '.', '.', '.'],
                ['.', 'X', 'X', 'X', '.'],
                ['.', 'X', 'X', '.', '.'],
                ['.', '.', '.', '.', '.'],
                ['.', '.', '.', '.', '.']
            ];
            expect(getNextCellState(overpopGrid, 2, 2, 5, 5)).toBe('.');
        });
    });

    describe('Тест формату вводу/виводу', () => {
        test('приклад виводу', () => {
            const input = `3\n8 5\n.....\n..X..\n...X.\n.XXX.\n.....\n.....\n.....\n.....`;
            const { generations, rows, cols, grid } = parseInput(input);
            const resultGrid = runGenerations(grid, rows, cols, generations);
            
           const expectedOutput = `.....\n.....\n..X..\n...XX\n..XX.\n.....\n.....\n.....`;
            
            expect(formatOutput(resultGrid)).toBe(expectedOutput);
        });
    });
});
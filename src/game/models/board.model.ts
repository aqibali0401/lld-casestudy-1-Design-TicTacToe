import { Cell } from "./cell.model";



export class Board {
    private _grid: Cell[][];

    constructor(public readonly size: number) {
        this._grid = [];
        this.initializeBoard();
    }
    // Getters
    get grid(): Cell[][] {
        return this._grid;
    }

    // Methods
    private initializeBoard(): void {
        for (let row = 0; row < this.size; row++) {
            const rowCells: Cell[] = [];
            for (let col = 0; col < this.size; col++) {
                rowCells.push(new Cell(row, col));
            }
            this._grid.push(rowCells);
        }
    }

    // get cell by coordinates
    getCell(row: number, col: number): Cell {
        if (!this.isValidPosition(row, col)) {
            throw new Error(`Invalid cell coordinates (${row}, ${col})`);
        }
        return this._grid[row][col];
    }

    // validate cell coordinates
    private isValidPosition(row: number, col: number): boolean {
        return row >= 0 && row < this.size && col >= 0 && col < this.size;
    }

    // Check if board is full (draw condition)
    isFull(): boolean {
        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                if (this._grid[row][col].isEmpty()) {
                    return false;
                }
            }
        } return true;
    }

    // For debugging
    printBoard(): void {
        console.log('\n');
        for (let row = 0; row < this.size; row++) {
            let rowStr = '';
            for (let col = 0; col < this.size; col++) {
                const symbol = this._grid[row][col].symbol || '-';
                rowStr += ` ${symbol} `;
                if (col < this.size - 1) rowStr += '|';
            }
            console.log(rowStr);
            if (row < this.size - 1) {
                console.log('-'.repeat(this.size * 4 - 1));
            }
        }
        console.log('\n');
    }


}
import { CellState } from "../enums";

export class Cell {
    private _cellState: CellState = CellState.EMPTY;

    constructor(
        public readonly row: number,
        public readonly col: number,
        private _symbol: string | null = null,
    ) { }

    // Getters and Setters
    get symbol(): string | null {
        return this._symbol;
    }

    get cellState(): CellState {
        return this._cellState;
    }

    // Methods
    isEmpty(): boolean {
        return this._cellState === CellState.EMPTY;
    }

    setSymbol(symbol: string): void {
        if (!this.isEmpty()) {
            throw new Error(`Cell (${this.row}, ${this.col}) is already filled`);
        }
        this._symbol = symbol;
        this._cellState = CellState.FILLED;
    }

    clear(): void {
        this._symbol = null;
        this._cellState = CellState.EMPTY;
    }
}
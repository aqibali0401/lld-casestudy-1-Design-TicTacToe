import { Player } from "./player.model";



export class Move {
    public readonly timestamp: Date;

    constructor(
        public readonly player: Player,
        public readonly row: number,
        public readonly col: number,
    ) {
        this.timestamp = new Date();
    }
}
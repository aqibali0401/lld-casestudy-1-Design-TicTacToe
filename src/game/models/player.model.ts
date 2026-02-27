import { PlayerType } from './../enums/player-type.enum';




export class Player {
    constructor(
        public readonly id: string,
        public readonly name: string,
        public readonly symbol: string,
        public readonly playerType: PlayerType = PlayerType.HUMAN,
    ) { }
}
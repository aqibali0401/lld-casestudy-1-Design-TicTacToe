/// <reference types="node" />
import { Injectable } from '@nestjs/common';
import * as readline from 'readline';
import { GameService } from '../services/game.service';
import { BotDifficultyLevel, GameState } from '../enums';
import { CreateGameDto } from '../dtos';

/**
 * Game CLI Runner - Terminal Layer
 *
 * Responsibilities:
 * - Read user input from terminal
 * - Display game board and prompts
 * - Delegate game logic to GameService
 */
@Injectable()
export class GameCli {
    constructor(private readonly gameService: GameService) { }

    async start(): Promise<void> {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
        });

        const ask = (question: string) =>
            new Promise<string>((resolve) => rl.question(question, resolve));

        console.log('Welcome to TicTacToe (Terminal Edition)!');

        // Board size validation
        let boardSize = 3;
        while (true) {
            const boardSizeInput = (await ask('Board size (3-10, default 3): ')).trim();
            if (boardSizeInput === '') {
                boardSize = 3;
                break;
            }
            const parsed = Number(boardSizeInput);
            if (!Number.isNaN(parsed) && Number.isInteger(parsed) && parsed >= 3 && parsed <= 10) {
                boardSize = parsed;
                break;
            }
            console.log('Invalid input. Please enter a number between 3 and 10.');
        }

        const player1Name = (await ask('Player 1 name: ')).trim() || 'Player 1';
        
        // Player 1 symbol validation
        let player1Symbol = '';
        while (true) {
            const input = (await ask('Player 1 symbol (single character, e.g. X): ')).trim();
            if (input === '') {
                player1Symbol = 'X';
                break;
            }
            if (input.length === 1 && /^[a-zA-Z0-9]$/.test(input)) {
                player1Symbol = input.toUpperCase();
                break;
            }
            console.log('Invalid input. Please enter a single character (A-Z or 0-9).');
        }

        // Opponent choice validation
        let useBot = false;
        while (true) {
            const opponentChoice = (await ask('Play against (1) Human or (2) Bot? [1/2]: ')).trim();
            if (opponentChoice === '1') {
                useBot = false;
                break;
            } else if (opponentChoice === '2') {
                useBot = true;
                break;
            }
            console.log('Invalid input. Please enter 1 for Human or 2 for Bot.');
        }

        let player2Name = 'Bot';
        let player2Symbol = player1Symbol.toUpperCase() === 'X' ? 'O' : 'X';
        let botDifficulty = BotDifficultyLevel.EASY;

        if (useBot) {
            console.log('Playing against Bot!');
            // Bot difficulty validation
            while (true) {
                const diffChoice = (await ask('Bot difficulty - (1) Easy, (2) Medium, (3) Hard [1/2/3]: ')).trim();
                if (diffChoice === '1') {
                    botDifficulty = BotDifficultyLevel.EASY;
                    break;
                } else if (diffChoice === '2') {
                    botDifficulty = BotDifficultyLevel.MEDIUM;
                    break;
                } else if (diffChoice === '3') {
                    botDifficulty = BotDifficultyLevel.HARD;
                    break;
                }
                console.log('Invalid input. Please enter 1, 2, or 3.');
            }
        } else {
            player2Name = (await ask('Player 2 name: ')).trim() || 'Player 2';
            
            // Player 2 symbol validation
            while (true) {
                const input = (await ask('Player 2 symbol (single character, e.g. O): ')).trim();
                if (input === '') {
                    player2Symbol = player1Symbol === 'X' ? 'O' : 'X';
                    break;
                }
                if (input.length === 1 && /^[a-zA-Z0-9]$/.test(input)) {
                    player2Symbol = input.toUpperCase();
                    // Check if same as player 1
                    if (player2Symbol === player1Symbol) {
                        console.log(`Invalid input. Player 2 symbol must be different from Player 1 (${player1Symbol}).`);
                        continue;
                    }
                    break;
                }
                console.log('Invalid input. Please enter a single character (A-Z or 0-9).');
            }
        }

        const createDto: CreateGameDto = {
            boardSize,
            player1Name,
            player1Symbol,
            player2Name,
            player2Symbol,
            useBot,
            botDifficulty,
        };

        let game = this.gameService.createGame(createDto);

        while (game.gameState === GameState.IN_PROGRESS) {
            this.renderBoard(this.gameService.getBoardState(game.id));
            const currentPlayer = game.getCurrentPlayer();

            // Handle bot move automatically
            if (this.gameService.isCurrentPlayerBot(game.id)) {
                console.log(`${currentPlayer.name} is thinking...`);
                await this.delay(500); // Small delay for better UX
                const botMove = this.gameService.getBotMove(game.id);
                console.log(`${currentPlayer.name} plays: ${botMove.row} ${botMove.col}`);
                try {
                    game = this.gameService.makeMove(game.id, botMove);
                } catch (err: any) {
                    console.log(err.message || 'Bot made invalid move.');
                }
                continue;
            }

            const input = (await ask(
                `${currentPlayer.name} (${currentPlayer.symbol}) move [row col] | u=undo | q=quit: `,
            ))
                .trim()
                .toLowerCase();

            if (input === 'q') {
                console.log('Exiting game...');
                rl.close();
                return;
            }

            if (input === 'u') {
                try {
                    game = this.gameService.undoMove(game.id);
                } catch (err) {
                    console.log('Nothing to undo.');
                }
                continue;
            }

            const [rowStr, colStr] = input.split(' ');
            const row = Number(rowStr);
            const col = Number(colStr);

            if (Number.isNaN(row) || Number.isNaN(col)) {
                console.log('Invalid input. Please enter row and column like: 0 2');
                continue;
            }

            if (!Number.isInteger(row) || !Number.isInteger(col) || row < 0 || row >= boardSize || col < 0 || col >= boardSize) {
                console.log(`Invalid position. Please enter coordinates between 0 and ${boardSize - 1}.`);
                continue;
            }

            try {
                game = this.gameService.makeMove(game.id, { row, col });
            } catch (err: any) {
                console.log(err.message || 'Invalid move. Try again.');
            }
        }

        this.renderBoard(this.gameService.getBoardState(game.id));
        if (game.gameState === GameState.DRAW) {
            console.log('Game ended in a draw.');
        } else {
            console.log(`Winner: ${game.winner?.name}`);
        }

        rl.close();
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    private renderBoard(board: string[][]): void {
        const size = board.length;
        
        // Column headers
        let colHeader = '    ';
        for (let c = 0; c < size; c++) {
            colHeader += ` ${c}  `;
        }
        console.log(colHeader);
        
        // Separator line
        const separator = '   +' + '---+'.repeat(size);
        console.log(separator);
        
        for (let row = 0; row < size; row++) {
            let rowLine = ` ${row} |`;
            for (let col = 0; col < size; col++) {
                const cell = board[row][col];
                if (cell === '-') {
                    // Show position hint for empty cells
                    rowLine += `${row},${col}|`;
                } else {
                    rowLine += ` ${cell} |`;
                }
            }
            console.log(rowLine);
            console.log(separator);
        }
        console.log('');
    }
}
import { SoundService } from '@/layout/services/sound.service';
import { Opening } from '@/models';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Chess } from 'chess.js';

declare var Chessboard: any;

@Component({
    selector: 'app-board',
    imports: [],
    template: `<div id="board" style="width: 750px"></div>`,
})
export class Board {
    private _soundService = inject(SoundService);
    private _game = new Chess();
    private _board: any;

    private _nextMove = computed<string | null>(() => {
        const opening = this.selectedOpening();
        if (!opening) return null;

        const movesArray = [];
        // const movesArray = opening.moves.split(' ');
        const filteredMoves = movesArray.filter((move) => isNaN(Number(move)) && move !== '*');

        return filteredMoves[this.moveIndex()];
    });

    selectedOpening = input<Opening | null>();
    moveIndex = signal<number>(0);

    constructor() {
        effect(() => this._processNewOpening(this.selectedOpening()));
    }

    ngAfterViewInit(): void {
        this._board = Chessboard('board', {
            draggable: true,
            position: 'start',
            pieceTheme: '/assets/img/chesspieces/wikipedia/{piece}.png',
            onDrop: (source: string, target: string) => this._onDrop(source, target),
        });
    }

    /**
     * Handles piece drop events on the chessboard.
     * @param source The source square of the piece being moved.
     * @param target The target square where the piece is dropped.
     * @returns 'snapback' if the move is invalid, otherwise undefined.
     */
    private _onDrop(source: string, target: string) {
        // If no opening is selected, snap back
        if (!this.selectedOpening()) return 'snapback';

        // Handling incorrect player move
        if (this._nextMove() && target !== this._nextMove()) {
            this._soundService.play('invalid');
            this._board.position(this._game.fen());
            return 'snapback';
        }

        // Try to make the expected move programmatically
        const moveResult = this._makeMove(target, source);
        if (!moveResult) return 'snapback';

        // Correct move — update board
        this._board.position(this._game.fen());

        // Making AI move
        setTimeout(() => this._makeMove(), 500);

        return undefined;
    }

    /**
     * Processes a newly selected opening.
     * @param opening The newly selected opening.
     */
    private _processNewOpening(opening: Opening) {
        if (opening) {
            // Reset the board and game state
            this._resetGame();

            // Rotate the board based on the opening color
            const orientation = opening.isForWhite ? 'white' : 'black';
            this._board.orientation(orientation);
            this.moveIndex.set(0);

            // If player is black, make the first white move
            if (!opening.isForWhite) this._makeMove();
        }
    }

    /**
     * Makes a move on the chessboard.
     * @param target The target square to move to.
     * @param source The source square to move from.
     * @returns Whether the move was successful.
     */
    private _makeMove(target: string = null, source: string = null) {
        const moveToMake = target ? target : this._nextMove();
        const attemptedMove = this._game.move({ from: source, to: moveToMake, promotion: 'q' });
        if (!attemptedMove) return null;

        this._board.position(this._game.fen());
        this._soundService.play('move');
        this.moveIndex.update((n) => n + 1);
        return attemptedMove;
    }

    /**
     * Resets the game state and restarts the board.
     */
    private _resetGame() {
        this._game.reset();
        this._board.start();
    }

    ngOnDestroy(): void {
        if (this._board) {
            this._board.destroy();
        }
    }
}

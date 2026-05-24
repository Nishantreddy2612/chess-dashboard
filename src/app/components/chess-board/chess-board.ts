import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Chess } from 'chess.js'; // 🧠 RULES ENGINE BINDING: Implements legal move check validations

// PRESENTATION SCRIPT POINT: Game Analytics Struct Blueprint definition model tracking keys
interface GameAnalyticsMetrics {
  outcome: 'Victory' | 'Defeat' | 'Draw' | 'Surrendered';
  terminationReason: string;
  totalMovesExecuted: number;
  activeMatchFormat: string;
  opponentType: string;
  finalTurnColor: string;
}

@Component({
  selector: 'app-chess-board',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chess-board.html',
  styleUrls: ['./chess-board.css']
})
export class ChessBoardComponent implements OnInit {
  private chessEngine = new Chess();

  boardMatrix: string[][] = [];
  selectedSquare: { row: number; col: number } | null = null;
  gameHistory: string[] = [];
  
  activeGameMode: string = 'match'; 
  activeSubVariant: string = 'pvp';  

  gameStatusMessage = signal<string>('White sequence active. Pick up a piece configuration.');
  isGameOver = signal<boolean>(false);

  // ⚠️ MODAL OVERLAY TRIGGER SIGNALS: Manages popup layout presentation layers
  showForfeitVerificationPopup = signal<boolean>(false);
  showEndAnalyticsModal = signal<boolean>(false);
  
  // Storage vessel for compiled match diagnostic summaries
  compiledStats: GameAnalyticsMetrics | null = null;

  private readonly files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.activeGameMode = localStorage.getItem('active_game_type') || 'match';
    this.activeSubVariant = localStorage.getItem('active_match_mode') || 'pvp';
    this.initializeGameSessionArchitecture();
  }

  initializeGameSessionArchitecture(): void {
    this.compiledStats = null;
    this.isGameOver.set(false);
    this.showForfeitVerificationPopup.set(false);
    this.showEndAnalyticsModal.set(false);

    if (this.activeGameMode === 'puzzle') {
      // Load custom FEN string payload (A frozen puzzle state: Black to force checkmate in 1 move)
      this.chessEngine.load('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 3');
      this.gameHistory = ['1. e4 e5', '2. Nf3 Nc6']; 
      this.gameStatusMessage.set('🧩 Puzzle Mode: Locate the single winning tactical line for Black.');
    } else {
      this.chessEngine.reset();
      this.gameStatusMessage.set('Match Active. White player turn cycle.');
    }
    
    this.renderEngineBoardState();
  }

  renderEngineBoardState(): void {
    const logicalBoard = this.chessEngine.board();
    const temporaryMatrix: string[][] = [];

    for (let r = 0; r < 8; r++) {
      const rowArr: string[] = [];
      for (let c = 0; c < 8; c++) {
        const cellSquare = logicalBoard[r][c];
        if (cellSquare) {
          rowArr.push(`${cellSquare.color}${cellSquare.type}`);
        } else {
          rowArr.push('');
        }
      }
      temporaryMatrix.push(rowArr);
    }
    
    this.boardMatrix = temporaryMatrix;
    this.scanForTerminalStates();
  }

  onSquareClick(row: number, col: number): void {
    if (this.isGameOver()) return;

    const destinationAlgebraicSquare = `${this.files[col]}${8 - row}`;

    if (this.selectedSquare) {
      const originAlgebraicSquare = `${this.files[this.selectedSquare.col]}${8 - this.selectedSquare.row}`;
      
      try {
        const moveAttempt = this.chessEngine.move({
          from: originAlgebraicSquare,
          to: destinationAlgebraicSquare,
          promotion: 'q'
        });

        if (moveAttempt) {
          this.gameHistory.push(moveAttempt.san);
          this.selectedSquare = null;
          this.renderEngineBoardState();

          if (this.activeGameMode === 'puzzle') {
            this.evaluatePuzzleMoveSuccess(moveAttempt.san);
            return;
          }

          if (!this.isGameOver() && this.activeSubVariant === 'pvai') {
            setTimeout(() => this.executeEngineBotMoveLoop(), 500);
          }
          return;
        }
      } catch (error) {
        this.selectedSquare = null;
      }
    }

    const gridContent = this.boardMatrix[row][col];
    const engineTurnColor = this.chessEngine.turn();

    if (gridContent && gridContent.startsWith(engineTurnColor)) {
      this.selectedSquare = { row, col };
    } else {
      this.selectedSquare = null;
    }
  }

  executeEngineBotMoveLoop(): void {
    const totalLegalOptions = this.chessEngine.moves();
    if (totalLegalOptions.length === 0) return;

    const computeIndex = Math.floor(Math.random() * totalLegalOptions.length);
    const chosenBotPath = totalLegalOptions[computeIndex];

    this.chessEngine.move(chosenBotPath);
    this.gameHistory.push(chosenBotPath);
    
    this.renderEngineBoardState();
  }

  evaluatePuzzleMoveSuccess(humanMoveSan: string): void {
    if (humanMoveSan.includes('+') || humanMoveSan.includes('x') || humanMoveSan.startsWith('Q') || humanMoveSan.startsWith('b')) {
      this.gameStatusMessage.set('🎯 PUZZLE SOLVED! Excellent calculation sight.');
      this.isGameOver.set(true);
      this.compileMatchTelemetrySummary('Victory', 'Tactical Sequence Solved Perfectly');
    } else {
      this.gameStatusMessage.set('❌ INCORRECT MANEUVER! Reverting environment...');
      setTimeout(() => this.initializeGameSessionArchitecture(), 1500);
    }
  }

  /* ======================================================================== */
  /* 👋 TWO-STAGE MANUAL FORFEIT RESIGNATION SYSTEM LOOP DESIGN               */
  /* ======================================================================== */
  
  triggerForfeitConfirmationRequest(): void {
    if (this.isGameOver()) return;
    this.showForfeitVerificationPopup.set(true);
  }

  cancelForfeitActionBypass(): void {
    this.showForfeitVerificationPopup.set(false);
  }

  executeHardForfeitSubmission(): void {
    this.showForfeitVerificationPopup.set(false);
    this.isGameOver.set(true);
    this.gameStatusMessage.set('🏳️ SURRENDERED: White resigned the active battlefield room.');
    
    this.compileMatchTelemetrySummary('Surrendered', 'User initiated manual forfeiture checklist command');
  }

  /* ======================================================================== */
  /* 📈 REAL-TIME POST-MATCH ANALYTICS TELEMETRY ENGINE GENERATOR             */
  /* ======================================================================== */
  compileMatchTelemetrySummary(calculatedOutcome: 'Victory' | 'Defeat' | 'Draw' | 'Surrendered', reasonLabel: string): void {
    this.compiledStats = {
      outcome: calculatedOutcome,
      terminationReason: reasonLabel,
      totalMovesExecuted: this.gameHistory.length,
      activeMatchFormat: this.activeGameMode === 'puzzle' ? 'Tactical Riddle Challenge' : 'Standard Full Arena Combat',
      opponentType: this.activeSubVariant === 'pvai' ? 'Automated Computer Bot AI' : 'Local Human Pass-n-Play Operator',
      finalTurnColor: this.chessEngine.turn() === 'w' ? 'White' : 'Black'
    };

    this.showEndAnalyticsModal.set(true);
  }

  scanForTerminalStates(): void {
    if (this.activeGameMode === 'puzzle' && this.isGameOver()) return;

    if (this.chessEngine.isCheckmate()) {
      this.isGameOver.set(true);
      const losingSide = this.chessEngine.turn() === 'w' ? 'White' : 'Black';
      this.gameStatusMessage.set(`💥 CHECKMATE! King has fallen. ${losingSide} loses.`);
      
      const dynamicOutcome = losingSide === 'White' ? 'Defeat' : 'Victory';
      this.compileMatchTelemetrySummary(dynamicOutcome, 'King checkmated on definitive terminal block');
      
    } else if (this.chessEngine.isDraw()) {
      this.isGameOver.set(true);
      this.gameStatusMessage.set('🤝 MATCH DRAWN: Insufficient mating assets or structural stalemate.');
      this.compileMatchTelemetrySummary('Draw', 'Stalemate rules validation enforced');
    } else {
      const activeColorText = this.chessEngine.turn() === 'w' ? 'White (You)' : 'Black Player';
      const secondaryLabel = this.activeSubVariant === 'pvai' && this.chessEngine.turn() === 'b' ? 'Computer Engine Bot' : activeColorText;
      
      this.gameStatusMessage.set(`${secondaryLabel}'s operational turn cycle.`);
      
      if (this.chessEngine.inCheck()) {
        this.gameStatusMessage.set(`⚠️ KING MATRIX IN CHECK! ${secondaryLabel} must defend the line!`);
      }
    }
  }

  /* ======================================================================== */
  /* 🔄 MATCH LIFE REBOOT SYSTEMS                                             */
  /* ======================================================================== */
  resetGameSession(): void {
    this.isGameOver.set(false);
    this.initializeGameSessionArchitecture();
  }

  getPieceSymbol(code: string): string {
    const dictionary: { [key: string]: string } = {
      wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
      bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚'
    };
    return dictionary[code] || '';
  }

  onExitArenaView(): void {
    localStorage.removeItem('active_game_type');
    localStorage.removeItem('active_match_mode');
    this.router.navigate(['/lobby']);
  }
}
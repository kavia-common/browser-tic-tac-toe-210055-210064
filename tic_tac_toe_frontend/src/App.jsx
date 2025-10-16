/* ============================================================================
   REQUIREMENT TRACEABILITY
   ----------------------------------------------------------------------------
   Requirement ID: REQ-TTT-000
   User Story: As users, we can play a GxP-compliant Tic Tac Toe in browser.
   Acceptance Criteria:
     - 3x3 board, alternate X/O
     - Winner/draw detection, stop input when over
     - Restart clears state
     - Ocean Professional styling
     - Client-side audit trail hooks for moves/resets
   GxP Impact: YES
   Risk Level: LOW
   Validation Protocol: VP-TTT-APP-001
   Release Checklist:
     [x] Input validation
     [x] Audit hooks
     [x] Error handling
     [x] Inline documentation
   ========================================================================== */

import React, { useMemo, useState } from 'react';
import './styles/theme.css';
import Board from './components/Board';
import StatusBar from './components/StatusBar';
import { calculateWinner, isDraw, nextPlayer, safePlaceMark, validateBoard } from './lib/gameLogic';
import { buildAuditEntry, logAudit } from './lib/audit';

const EMPTY_BOARD = Array(9).fill('');

/**
 * PUBLIC_INTERFACE
 * App
 * Main game component controlling state and audit logging.
 */
export default function App() {
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [error, setError] = useState('');

  // Derived state: winner, draw, next
  const { winner, line } = useMemo(() => {
    try {
      return calculateWinner(board);
    } catch (e) {
      // validation fallback
      return { winner: null, line: null };
    }
  }, [board]);

  const draw = useMemo(() => {
    try {
      return isDraw(board);
    } catch {
      return false;
    }
  }, [board]);

  const current = useMemo(() => {
    try {
      return nextPlayer(board);
    } catch {
      return 'X';
    }
  }, [board]);

  const gameOver = !!winner || draw;

  // Handle selection with validation and audit
  const handleSelect = (index) => {
    try {
      setError('');
      validateBoard(board);
      const mark = current;
      const before = board.slice();
      const res = safePlaceMark(board, index, mark);
      if (res.ok) {
        setBoard(res.board);
        // log audit move
        try {
          logAudit(buildAuditEntry({
            action: 'MOVE',
            userId: 'guest',
            beforeState: before,
            afterState: res.board,
            reason: 'User placed mark',
          }));
        } catch (auditErr) {
          // If audit fails, capture a non-blocking error
          console.error('Audit logging failed', auditErr);
        }
      } else {
        setError(res.error);
        // Log technicalError path
        try {
          logAudit(buildAuditEntry({
            action: 'MOVE',
            userId: 'guest',
            beforeState: before,
            afterState: before,
            reason: 'Invalid move rejected',
            technicalError: res.error,
          }));
        } catch (auditErr) {
          console.error('Audit logging failed', auditErr);
        }
      }
    } catch (e) {
      setError(e?.message || 'Unexpected error');
      try {
        logAudit(buildAuditEntry({
          action: 'MOVE',
          userId: 'guest',
          beforeState: board,
          afterState: board,
          reason: 'Exception during move',
          technicalError: String(e),
        }));
      } catch (auditErr) {
        console.error('Audit logging failed', auditErr);
      }
    }
  };

  // Restart game
  const handleRestart = () => {
    const before = board.slice();
    const after = EMPTY_BOARD.slice();
    setBoard(after);
    setError('');
    try {
      logAudit(buildAuditEntry({
        action: 'RESET',
        userId: 'guest',
        beforeState: before,
        afterState: after,
        reason: 'User restarted game',
      }));
    } catch (auditErr) {
      console.error('Audit logging failed', auditErr);
    }
  };

  let statusText = `Next: ${current}`;
  let statusType = 'info';
  if (winner) {
    statusText = `Winner: ${winner}`;
    statusType = 'success';
  } else if (draw) {
    statusText = 'Draw game';
    statusType = 'error';
  }

  return (
    <div className="ocean-app">
      <div className="container">
        <div className="card" role="region" aria-label="Tic Tac Toe application">
          <div className="header">
            <div>
              <h1 className="title">Tic Tac Toe</h1>
              <p className="subtitle">Ocean Professional • Modern UI</p>
            </div>
          </div>

          <Board board={board} disabled={gameOver} onSelect={handleSelect} />

          <StatusBar statusText={statusText} statusType={statusType} onRestart={handleRestart} />

          {error && (
            <div
              role="alert"
              style={{
                marginTop: 12,
                padding: '10px 14px',
                borderRadius: 12,
                border: '1px solid rgba(239,68,68,0.35)',
                background: 'rgba(239,68,68,0.08)',
                color: '#991b1b',
                fontWeight: 600
              }}
              data-testid="error-banner"
            >
              {error}
            </div>
          )}

          <p className="helper">
            Tip: Use keyboard Enter/Space to place a mark on a focused square. Game ends when a player wins or it’s a draw.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   REQUIREMENT TRACEABILITY
   ----------------------------------------------------------------------------
   Requirement ID: REQ-TTT-004
   User Story: As a player, I want a 3x3 grid to play on.
   Acceptance Criteria:
     - Renders 9 squares
     - Passes disabled state when game over
   GxP Impact: NO (stateless view)
   Risk Level: LOW
   Validation Protocol: VP-TTT-UI-002
   ========================================================================== */

import React from 'react';
import PropTypes from 'prop-types';
import Square from './Square';

/**
 * PUBLIC_INTERFACE
 * Board
 * Renders the 3x3 board.
 * Props:
 *  - board: string[] length 9
 *  - disabled: boolean
 *  - onSelect: (index: number) => void
 */
export default function Board({ board, disabled, onSelect }) {
  return (
    <div className="board" role="grid" aria-label="Tic Tac Toe board">
      {board.map((val, idx) => (
        <Square
          key={idx}
          value={val}
          index={idx}
          disabled={disabled}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

Board.propTypes = {
  board: PropTypes.arrayOf(PropTypes.oneOf(['', 'X', 'O'])).isRequired,
  disabled: PropTypes.bool,
  onSelect: PropTypes.func.isRequired,
};

Board.defaultProps = {
  disabled: false,
};

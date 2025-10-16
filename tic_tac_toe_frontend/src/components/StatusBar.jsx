/* ============================================================================
   REQUIREMENT TRACEABILITY
   ----------------------------------------------------------------------------
   Requirement ID: REQ-TTT-005
   User Story: As a player, I want to see current turn and control to restart.
   Acceptance Criteria:
     - Shows next player, winner, or draw
     - Provides a Restart button
   GxP Impact: NO (display and control trigger)
   Risk Level: LOW
   Validation Protocol: VP-TTT-UI-003
   ========================================================================== */

import React from 'react';
import PropTypes from 'prop-types';

/**
 * PUBLIC_INTERFACE
 * StatusBar
 * Displays game status and provides restart control.
 * Props:
 *  - statusText: string
 *  - statusType: 'info' | 'success' | 'error'
 *  - onRestart: () => void
 */
export default function StatusBar({ statusText, statusType, onRestart }) {
  const dotClass =
    statusType === 'success' ? 'status-dot success'
      : statusType === 'error' ? 'status-dot error'
      : 'status-dot';

  return (
    <div className="status-bar">
      <div className="status-pill" role="status" aria-live="polite">
        <span className={dotClass} aria-hidden="true" />
        <span>{statusText}</span>
      </div>
      <button className="btn" onClick={onRestart} aria-label="Restart game" data-testid="restart-btn">
        ↻ New Game
      </button>
    </div>
  );
}

StatusBar.propTypes = {
  statusText: PropTypes.string.isRequired,
  statusType: PropTypes.oneOf(['info', 'success', 'error']),
  onRestart: PropTypes.func.isRequired,
};

StatusBar.defaultProps = {
  statusType: 'info',
};

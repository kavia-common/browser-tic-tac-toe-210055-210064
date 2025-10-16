/* ============================================================================
   REQUIREMENT TRACEABILITY
   ----------------------------------------------------------------------------
   Requirement ID: REQ-TTT-003
   User Story: As a player, I need to click or use keyboard to place my mark.
   Acceptance Criteria:
     - Button-like square, focusable, accessible
     - Prevent input when disabled or occupied
   GxP Impact: YES - input validation at UI boundary
   Risk Level: LOW
   Validation Protocol: VP-TTT-UI-001
   ========================================================================== */

import React from 'react';
import PropTypes from 'prop-types';

/**
 * PUBLIC_INTERFACE
 * Square
 * Renders a single tic-tac-toe square (button).
 * GxP Critical: Yes - user input entry point
 * Props:
 *  - value: 'X' | 'O' | ''
 *  - index: number 0-8
 *  - disabled: boolean
 *  - onSelect: function(index: number) => void
 */
export default function Square({ value, index, disabled, onSelect }) {
  const markClass = value === 'X' ? 'x' : value === 'O' ? 'o' : '';

  const handleClick = (e) => {
    e.preventDefault();
    if (disabled) return;
    if (typeof onSelect === 'function') {
      onSelect(index);
    }
  };

  const handleKeyDown = (e) => {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (typeof onSelect === 'function') {
        onSelect(index);
      }
    }
  };

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={`Board cell ${index + 1}${value ? ` occupied by ${value}` : ''}`}
      aria-disabled={disabled ? 'true' : 'false'}
      className={`square ${markClass}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      data-testid={`square-${index}`}
    >
      {value}
    </div>
  );
}

Square.propTypes = {
  value: PropTypes.oneOf(['X', 'O', '']).isRequired,
  index: PropTypes.number.isRequired,
  disabled: PropTypes.bool,
  onSelect: PropTypes.func.isRequired,
};

Square.defaultProps = {
  disabled: false,
};

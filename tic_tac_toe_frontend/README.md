# Tic Tac Toe – Ocean Professional

A lightweight, modern React Tic Tac Toe game with GxP-aligned documentation patterns and client-side audit hooks.

## Run

- npm start
- Open http://localhost:3000

## Features

- 3x3 board, alternating X/O
- Winner and draw detection
- Restart button
- Ocean Professional styling (rounded corners, subtle shadows, gradients)
- Accessibility: keyboard support, ARIA labels
- Client-side audit trail hooks (in-memory) for MOVE and RESET with:
  - timestamp (ISO 8601), action, userId (guest), before/after state, reason, technicalError

## Code Structure

- src/App.jsx – main container with logic and audit calls
- src/components/Board.jsx – 3x3 grid
- src/components/Square.jsx – accessible square
- src/components/StatusBar.jsx – status and restart control
- src/lib/gameLogic.js – pure helpers (calculateWinner, isDraw, nextPlayer, validateBoard, safePlaceMark)
- src/lib/audit.js – audit log hook utilities
- src/styles/theme.css – Ocean Professional theme
- src/lib/gameLogic.test.js – unit test stubs
- src/App.test.js – simple UI test

## GxP Notes

This app includes inline "REQUIREMENT TRACEABILITY" headers and audit scaffolding for client-side moves/resets. Persistence, RBAC, and e-signatures are out of scope for this frontend-only container and should be implemented in a backend for full compliance.

## Testing

- npm test (Jest/React Testing Library)

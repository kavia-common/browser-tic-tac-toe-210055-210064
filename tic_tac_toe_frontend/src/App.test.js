import { render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

test('renders board and allows restart', () => {
  render(<App />);
  // Board squares exist
  const sq0 = screen.getByTestId('square-0');
  expect(sq0).toBeInTheDocument();

  // Place one move and then restart
  fireEvent.click(sq0);
  expect(sq0).toHaveTextContent(/X|O/);

  const btn = screen.getByTestId('restart-btn');
  fireEvent.click(btn);
  expect(sq0).toHaveTextContent('');
});

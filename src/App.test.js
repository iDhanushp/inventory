import { render, screen } from '@testing-library/react';
import App from './App';

test('renders inventory title', () => {
  render(<App />);
  expect(screen.getByText(/inventory management/i)).toBeInTheDocument();
});

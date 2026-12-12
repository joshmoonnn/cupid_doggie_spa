import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('shows the home page with a call-to-book link', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/cupid doggie spa/i);
  expect(screen.getByRole('link', { name: /call to book/i })).toHaveAttribute('href', 'tel:6572175109');
});

test('navigates to the contact page', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'Contact' }));
  expect(screen.getByRole('heading', { name: /contact us/i })).toBeInTheDocument();
  expect(screen.getByText(/169 E Imperial Hwy/)).toBeInTheDocument();
});

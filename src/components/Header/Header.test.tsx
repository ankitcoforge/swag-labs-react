import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Header } from './Header';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => vi.fn() };
});

function renderHeader() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <CartProvider>
          <Header />
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('Header', () => {
  beforeEach(() => sessionStorage.clear());

  it('renders the Swag Labs title', () => {
    renderHeader();
    expect(screen.getByText('Swag Labs')).toBeInTheDocument();
  });

  it('renders the shopping cart link', () => {
    renderHeader();
    expect(screen.getByTestId('shopping-cart-link')).toBeInTheDocument();
  });

  it('does not show cart badge when cart is empty', () => {
    renderHeader();
    expect(screen.queryByTestId('shopping-cart-badge')).not.toBeInTheDocument();
  });

  it('renders the hamburger menu button', () => {
    renderHeader();
    expect(screen.getByTestId('open-menu')).toBeInTheDocument();
  });
});

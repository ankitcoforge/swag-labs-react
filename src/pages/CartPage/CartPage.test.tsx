import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CartPage } from './CartPage';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => vi.fn() };
});

function renderCart(cartItems?: string) {
  if (cartItems) sessionStorage.setItem('saucedemo_cart', cartItems);
  return render(
    <MemoryRouter>
      <AuthProvider>
        <CartProvider>
          <CartPage />
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('CartPage', () => {
  beforeEach(() => sessionStorage.clear());

  it('shows empty cart message when no items', () => {
    renderCart();
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });

  it('renders cart-list container', () => {
    renderCart();
    expect(screen.getByTestId('cart-list')).toBeInTheDocument();
  });

  it('shows Checkout and Continue Shopping buttons', () => {
    renderCart();
    expect(screen.getByTestId('checkout')).toBeInTheDocument();
    expect(screen.getByTestId('continue-shopping')).toBeInTheDocument();
  });

  it('Checkout is disabled when cart is empty', () => {
    renderCart();
    expect(screen.getByTestId('checkout')).toBeDisabled();
  });

  it('renders a cart item when product is in session storage', () => {
    renderCart(JSON.stringify([{ productId: 4, quantity: 1 }]));
    expect(screen.getAllByTestId('cart-item')).toHaveLength(1);
    expect(screen.getByText('Sauce Labs Backpack')).toBeInTheDocument();
  });
});

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CheckoutStep2Page } from './CheckoutStep2Page';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

function renderStep2(cartItems?: string) {
  if (cartItems) sessionStorage.setItem('saucedemo_cart', cartItems);
  return render(
    <MemoryRouter>
      <AuthProvider>
        <CartProvider>
          <CheckoutStep2Page />
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('CheckoutStep2Page', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    sessionStorage.clear();
  });

  it('shows payment info SauceCard #31337', () => {
    renderStep2();
    expect(screen.getByText('SauceCard #31337')).toBeInTheDocument();
  });

  it('shows shipping info Free Pony Express', () => {
    renderStep2();
    expect(screen.getByText(/Free Pony Express/)).toBeInTheDocument();
  });

  it('renders subtotal, tax and total labels', () => {
    renderStep2(JSON.stringify([{ productId: 4, quantity: 1 }]));
    expect(screen.getByTestId('subtotal-label')).toHaveTextContent('29.99');
    expect(screen.getByTestId('tax-label')).toBeInTheDocument();
    expect(screen.getByTestId('total-label')).toBeInTheDocument();
  });

  it('navigates to checkout-complete on Finish', () => {
    renderStep2();
    fireEvent.click(screen.getByTestId('finish'));
    expect(mockNavigate).toHaveBeenCalledWith('/checkout-complete.html');
  });
});

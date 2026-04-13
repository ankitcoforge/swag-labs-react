import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CheckoutCompletePage } from './CheckoutCompletePage';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

function renderComplete() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <CartProvider>
          <CheckoutCompletePage />
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('CheckoutCompletePage', () => {
  it('shows Thank you heading', () => {
    renderComplete();
    expect(screen.getByText('Thank you for your order!')).toBeInTheDocument();
  });

  it('shows dispatch confirmation message', () => {
    renderComplete();
    expect(screen.getByText(/dispatched/)).toBeInTheDocument();
  });

  it('navigates to inventory when Back Home is clicked', () => {
    renderComplete();
    fireEvent.click(screen.getByText('Back Home'));
    expect(mockNavigate).toHaveBeenCalledWith('/inventory.html');
  });
});

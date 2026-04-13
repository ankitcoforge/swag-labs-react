import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CheckoutStep1Page } from './CheckoutStep1Page';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

function renderStep1() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <CartProvider>
          <CheckoutStep1Page />
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('CheckoutStep1Page', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    sessionStorage.clear();
  });

  it('renders First Name, Last Name, Postal Code inputs and Continue button', () => {
    renderStep1();
    expect(screen.getByTestId('firstName')).toBeInTheDocument();
    expect(screen.getByTestId('lastName')).toBeInTheDocument();
    expect(screen.getByTestId('postalCode')).toBeInTheDocument();
    expect(screen.getByTestId('continue')).toBeInTheDocument();
  });

  it('shows validation errors when all fields are empty on submit', () => {
    renderStep1();
    fireEvent.click(screen.getByTestId('continue'));
    expect(screen.getByText('First Name is required')).toBeInTheDocument();
    expect(screen.getByText('Last Name is required')).toBeInTheDocument();
    expect(screen.getByText('Postal Code is required')).toBeInTheDocument();
  });

  it('navigates to step 2 when all fields are filled', () => {
    renderStep1();
    fireEvent.change(screen.getByTestId('firstName'), { target: { value: 'John' } });
    fireEvent.change(screen.getByTestId('lastName'), { target: { value: 'Doe' } });
    fireEvent.change(screen.getByTestId('postalCode'), { target: { value: '12345' } });
    fireEvent.click(screen.getByTestId('continue'));
    expect(mockNavigate).toHaveBeenCalledWith('/checkout-step-two.html');
  });
});

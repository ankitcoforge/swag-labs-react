import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { InventoryPage } from './InventoryPage';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => vi.fn() };
});

function renderInventory() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <CartProvider>
          <InventoryPage />
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('InventoryPage', () => {
  beforeEach(() => {
    sessionStorage.clear();
    // Set standard_user session so the page renders products
    sessionStorage.setItem(
      'saucedemo_user',
      JSON.stringify({ username: 'standard_user', type: 'standard_user', password: 'secret_sauce' })
    );
  });

  it('renders 6 product items', () => {
    renderInventory();
    expect(screen.getAllByTestId('inventory-item')).toHaveLength(6);
  });

  it('renders the sort dropdown', () => {
    renderInventory();
    expect(screen.getByTestId('product-sort-container')).toBeInTheDocument();
  });

  it('renders all product names', () => {
    renderInventory();
    expect(screen.getByText('Sauce Labs Backpack')).toBeInTheDocument();
    expect(screen.getByText('Sauce Labs Fleece Jacket')).toBeInTheDocument();
  });
});

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProductDetailPage } from './ProductDetailPage';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => vi.fn() };
});

function renderDetail(id: number) {
  return render(
    <MemoryRouter initialEntries={[`/inventory-item.html?id=${id}`]}>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/inventory-item.html" element={<ProductDetailPage />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('ProductDetailPage', () => {
  beforeEach(() => sessionStorage.clear());

  it('renders product name, description, price for Sauce Labs Backpack', () => {
    renderDetail(4);
    expect(screen.getByTestId('inventory-item-name')).toHaveTextContent('Sauce Labs Backpack');
    expect(screen.getByTestId('inventory-item-price')).toHaveTextContent('$29.99');
    expect(screen.getByTestId('inventory-item-desc')).toBeInTheDocument();
  });

  it('shows Add to cart button initially', () => {
    renderDetail(4);
    expect(screen.getByTestId('add-to-cart')).toBeInTheDocument();
  });

  it('shows Remove button after adding to cart', () => {
    renderDetail(4);
    fireEvent.click(screen.getByTestId('add-to-cart'));
    expect(screen.getByTestId('remove')).toBeInTheDocument();
  });

  it('renders back-to-products button', () => {
    renderDetail(4);
    expect(screen.getByTestId('back-to-products')).toBeInTheDocument();
  });

  it('shows not found message for invalid product id', () => {
    renderDetail(99);
    expect(screen.getByText('Product not found.')).toBeInTheDocument();
  });
});

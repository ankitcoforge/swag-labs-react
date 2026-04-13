import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProductCard } from './ProductCard';
import { PRODUCTS } from '@/data/products';

const product = PRODUCTS[4]; // Sauce Labs Backpack

function renderCard(isInCart = false) {
  const onAdd = vi.fn();
  const onRemove = vi.fn();
  render(
    <MemoryRouter>
      <ProductCard
        product={product}
        isInCart={isInCart}
        onAddToCart={onAdd}
        onRemoveFromCart={onRemove}
      />
    </MemoryRouter>
  );
  return { onAdd, onRemove };
}

describe('ProductCard', () => {
  it('renders product name and price', () => {
    renderCard();
    expect(screen.getByTestId('inventory-item-name')).toHaveTextContent('Sauce Labs Backpack');
    expect(screen.getByText('$29.99')).toBeInTheDocument();
  });

  it('shows Add to cart button when not in cart', () => {
    renderCard(false);
    expect(screen.getByTestId('add-to-cart-sauce-labs-backpack')).toBeInTheDocument();
  });

  it('shows Remove button when in cart', () => {
    renderCard(true);
    expect(screen.getByTestId('remove-sauce-labs-backpack')).toBeInTheDocument();
  });

  it('calls onAddToCart when Add to cart is clicked', () => {
    const { onAdd } = renderCard(false);
    fireEvent.click(screen.getByTestId('add-to-cart-sauce-labs-backpack'));
    expect(onAdd).toHaveBeenCalledWith(4);
  });

  it('calls onRemoveFromCart when Remove is clicked', () => {
    const { onRemove } = renderCard(true);
    fireEvent.click(screen.getByTestId('remove-sauce-labs-backpack'));
    expect(onRemove).toHaveBeenCalledWith(4);
  });
});

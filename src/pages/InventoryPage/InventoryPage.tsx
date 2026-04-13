// SCRUM-19: Product Catalog — browse, sort & filter
// SCRUM-23: problem_user gets broken images; performance_glitch_user gets delayed load
import { useState, useEffect, useMemo } from 'react';
import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { PRODUCTS, sortProducts, type SortOption } from '@/data/products';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'az', label: 'Name (A to Z)' },
  { value: 'za', label: 'Name (Z to A)' },
  { value: 'lohi', label: 'Price (low to high)' },
  { value: 'hilo', label: 'Price (high to low)' },
];

export function InventoryPage() {
  const { user } = useAuth();
  const { addToCart, removeFromCart, isInCart } = useCart();
  const [sort, setSort] = useState<SortOption>('az');
  const [ready, setReady] = useState(user?.type !== 'performance_glitch_user');

  // SCRUM-23 / SCRUM-33: performance_glitch_user simulates a 3-second delay
  useEffect(() => {
    if (user?.type === 'performance_glitch_user') {
      const timer = setTimeout(() => setReady(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [user]);

  const sortedProducts = useMemo(() => sortProducts(PRODUCTS, sort), [sort]);

  const isProblemUser = user?.type === 'problem_user';

  if (!ready) {
    return (
      <div className="min-h-screen bg-gray-light">
        <Header />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-light">
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-6">
        {/* Page title and sort */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Products</h2>
          <select
            data-test="product-sort-container"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Sort products"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isInCart={isInCart(product.id)}
              onAddToCart={addToCart}
              onRemoveFromCart={removeFromCart}
              brokenImage={isProblemUser}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

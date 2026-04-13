// SCRUM-21: Shopping Cart — add, remove & review cart items
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { useCart } from '@/context/CartContext';
import { getProductById } from '@/data/products';

export function CartPage() {
  const { items, removeFromCart, cartCount } = useCart();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-light">
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Your Cart</h2>

        {/* Cart header row */}
        {items.length > 0 && (
          <div className="flex font-bold text-sm text-gray-500 mb-2 px-4">
            <span className="w-12">QTY</span>
            <span className="flex-1">DESCRIPTION</span>
          </div>
        )}

        {/* Cart items list */}
        <div data-test="cart-list" className="space-y-3">
          {items.length === 0 ? (
            <p className="text-gray-500 text-sm px-4">Your cart is empty.</p>
          ) : (
            items.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <div
                  key={item.productId}
                  data-test="cart-item"
                  className="bg-white rounded-lg border border-border p-4 flex items-start gap-4"
                >
                  <span
                    data-test="item-quantity"
                    className="w-8 text-center font-bold text-gray-600"
                  >
                    {item.quantity}
                  </span>
                  <div className="flex-1">
                    <p className="font-bold text-gray-800">{product.name}</p>
                    <p className="text-sm text-gray-500 mt-1">{product.description}</p>
                    <p className="font-bold text-gray-800 mt-2">${product.price.toFixed(2)}</p>
                  </div>
                  <button
                    data-test={`remove-${product.slug}`}
                    onClick={() => removeFromCart(item.productId)}
                    className="btn-secondary text-sm px-3 py-1"
                  >
                    Remove
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Action buttons */}
        <div className="flex justify-between mt-8 gap-4">
          <button
            data-test="continue-shopping"
            onClick={() => navigate('/inventory.html')}
            className="btn-secondary"
          >
            Continue Shopping
          </button>
          <button
            data-test="checkout"
            disabled={cartCount === 0}
            onClick={() => navigate('/checkout-step-one.html')}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Checkout
          </button>
        </div>
      </main>
    </div>
  );
}

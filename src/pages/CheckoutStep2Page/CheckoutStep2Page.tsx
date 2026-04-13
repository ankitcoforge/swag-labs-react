// SCRUM-22: Checkout Step 2 — Order Review
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { useCart } from '@/context/CartContext';
import { getProductById } from '@/data/products';

const TAX_RATE = 0.08;

export function CheckoutStep2Page() {
  const { items, resetCart } = useCart();
  const navigate = useNavigate();

  const subtotal = items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);

  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  function handleFinish() {
    resetCart();
    navigate('/checkout-complete.html');
  }

  return (
    <div className="min-h-screen bg-gray-light">
      <Header />

      <main className="max-w-xl mx-auto px-4 py-6">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Checkout: Overview</h2>
        <p className="text-gray-500 text-sm mb-6">Step 2 of 3</p>

        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          {/* Cart items */}
          <div className="space-y-3">
            {items.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <div key={item.productId} className="flex justify-between items-start border-b border-border pb-3">
                  <div>
                    <p className="font-bold text-gray-800">{product.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-gray-800">${(product.price * item.quantity).toFixed(2)}</p>
                </div>
              );
            })}
          </div>

          {/* Payment & Shipping info */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-bold text-gray-700 mb-1">Payment Information:</p>
              <p className="text-gray-600">SauceCard #31337</p>
            </div>
            <div>
              <p className="font-bold text-gray-700 mb-1">Shipping Information:</p>
              <p className="text-gray-600">Free Pony Express Delivery!</p>
            </div>
          </div>

          {/* Totals */}
          <div className="border-t border-border pt-4 space-y-1 text-sm">
            <div className="flex justify-between">
              <span data-test="subtotal-label" className="text-gray-600">
                Item total: ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span data-test="tax-label" className="text-gray-600">
                Tax: ${tax.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between font-bold text-base mt-2">
              <span data-test="total-label">Total: ${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between pt-2">
            <button
              type="button"
              onClick={() => navigate('/inventory.html')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button data-test="finish" onClick={handleFinish} className="btn-primary">
              Finish
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

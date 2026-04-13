// SCRUM-32: Product Detail Page — individual product view & deep linking
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { useCart } from '@/context/CartContext';
import { getProductById } from '@/data/products';

export function ProductDetailPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart, removeFromCart, isInCart } = useCart();

  const productId = Number(searchParams.get('id'));
  const product = getProductById(productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-light">
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-12 text-center">
          <p className="text-gray-500">Product not found.</p>
          <button
            onClick={() => navigate('/inventory.html')}
            className="btn-primary mt-4"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const inCart = isInCart(product.id);

  return (
    <div className="min-h-screen bg-gray-light">
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-6">
        {/* Back button */}
        <button
          data-test="back-to-products"
          onClick={() => navigate('/inventory.html')}
          className="text-primary font-medium hover:underline text-sm mb-6 flex items-center gap-1"
        >
          ← Back to Products
        </button>

        <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col md:flex-row gap-8">
          {/* Product image */}
          <div className="md:w-1/2">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/placeholder.svg';
              }}
            />
          </div>

          {/* Product details */}
          <div className="md:w-1/2 flex flex-col gap-4">
            <h1
              data-test="inventory-item-name"
              className="text-2xl font-bold text-gray-800"
            >
              {product.name}
            </h1>
            <p
              data-test="inventory-item-desc"
              className="text-gray-500 text-sm leading-relaxed"
            >
              {product.description}
            </p>
            <p
              data-test="inventory-item-price"
              className="text-xl font-bold text-gray-800"
            >
              ${product.price.toFixed(2)}
            </p>

            {inCart ? (
              <button
                data-test="remove"
                onClick={() => removeFromCart(product.id)}
                className="btn-secondary"
              >
                Remove
              </button>
            ) : (
              <button
                data-test="add-to-cart"
                onClick={() => addToCart(product.id)}
                className="btn-primary"
              >
                Add to cart
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

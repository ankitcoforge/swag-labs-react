// SCRUM-19: Product card with name, image, price, description, Add to Cart button
// SCRUM-21: Add/Remove cart button on each card
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import type { ProductCardProps } from './types';

export function ProductCard({
  product,
  isInCart,
  onAddToCart,
  onRemoveFromCart,
  brokenImage = false,
  className,
}: ProductCardProps) {
  return (
    <div
      data-test="inventory-item"
      className={cn(
        'bg-white border border-border rounded-lg p-4 flex flex-col gap-3 shadow-sm',
        className
      )}
    >
      {/* Product image */}
      <Link to={`/inventory-item.html?id=${product.id}`}>
        <img
          src={brokenImage ? '/images/broken.jpg' : product.image}
          alt={product.name}
          className="w-full h-40 object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/placeholder.svg';
          }}
        />
      </Link>

      {/* Product info */}
      <div className="flex flex-col flex-1 gap-1">
        <Link
          to={`/inventory-item.html?id=${product.id}`}
          className="font-bold text-gray-800 hover:text-primary"
        >
          <span data-test="inventory-item-name">{product.name}</span>
        </Link>
        <p className="text-sm text-gray-500 flex-1">{product.description}</p>
        <p className="font-bold text-gray-800 mt-2">
          ${product.price.toFixed(2)}
        </p>
      </div>

      {/* Add / Remove cart button */}
      {isInCart ? (
        <button
          data-test={`remove-${product.slug}`}
          onClick={() => onRemoveFromCart(product.id)}
          className="btn-secondary w-full text-sm"
        >
          Remove
        </button>
      ) : (
        <button
          data-test={`add-to-cart-${product.slug}`}
          onClick={() => onAddToCart(product.id)}
          className="btn-primary w-full text-sm"
        >
          Add to cart
        </button>
      )}
    </div>
  );
}

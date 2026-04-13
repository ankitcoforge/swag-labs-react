import type { Product } from '@/data/products';

export interface ProductCardProps {
  product: Product;
  isInCart: boolean;
  onAddToCart: (productId: number) => void;
  onRemoveFromCart: (productId: number) => void;
  /** problem_user gets broken images */
  brokenImage?: boolean;
  className?: string;
}

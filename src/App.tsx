import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { LoginPage } from '@/pages/LoginPage';
import { InventoryPage } from '@/pages/InventoryPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { CartPage } from '@/pages/CartPage';
import { CheckoutStep1Page } from '@/pages/CheckoutStep1Page';
import { CheckoutStep2Page } from '@/pages/CheckoutStep2Page';
import { CheckoutCompletePage } from '@/pages/CheckoutCompletePage';

export function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LoginPage />} />

          {/* Protected  */}
          <Route
            path="/inventory.html"
            element={
              <ProtectedRoute>
                <InventoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/inventory-item.html"
            element={
              <ProtectedRoute>
                <ProductDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart.html"
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout-step-one.html"
            element={
              <ProtectedRoute>
                <CheckoutStep1Page />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout-step-two.html"
            element={
              <ProtectedRoute>
                <CheckoutStep2Page />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout-complete.html"
            element={
              <ProtectedRoute>
                <CheckoutCompletePage />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

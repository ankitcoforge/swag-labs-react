// SCRUM-24: Persistent header — logo, cart icon with badge, hamburger menu
// SCRUM-34: Cart badge reflects accurate count at all times
import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { HamburgerMenu } from '@/components/HamburgerMenu';
import { cn } from '@/lib/utils';
import type { HeaderProps } from './types';

export function Header({ title = 'Swag Labs', className }: HeaderProps) {
  const { logout } = useAuth();
  const { cartCount, resetCart } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = useCallback(() => {
    resetCart();
    logout();
    navigate('/');
  }, [logout, resetCart, navigate]);

  const handleReset = useCallback(() => {
    resetCart();
    setMenuOpen(false);
  }, [resetCart]);

  return (
    <>
      <header
        className={cn(
          'bg-primary text-white flex items-center justify-between px-4 py-3 shadow-md',
          className
        )}
      >
        {/* Hamburger button */}
        <button
          data-test="open-menu"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
          className="text-white text-2xl p-1 hover:opacity-80"
        >
          ☰
        </button>

        {/* Logo / Title */}
        <Link
          to="/inventory.html"
          className="text-xl font-extrabold tracking-wide text-white hover:opacity-90"
        >
          {title}
        </Link>

        {/* Cart icon */}
        <Link
          data-test="shopping-cart-link"
          to="/cart.html"
          aria-label={`Shopping cart, ${cartCount} items`}
          className="relative text-white hover:opacity-80"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 5h14M9 21a1 1 0 100-2 1 1 0 000 2zm10 0a1 1 0 100-2 1 1 0 000 2z"
            />
          </svg>
          {cartCount > 0 && (
            <span
              data-test="shopping-cart-badge"
              className="absolute -top-2 -right-2 bg-secondary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
            >
              {cartCount}
            </span>
          )}
        </Link>
      </header>

      <HamburgerMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onLogout={handleLogout}
        onReset={handleReset}
      />
    </>
  );
}

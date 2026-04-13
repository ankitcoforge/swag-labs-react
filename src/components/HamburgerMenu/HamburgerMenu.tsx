// SCRUM-24: Hamburger menu — All Items, About, Logout, Reset App State
import { useEffect, useRef } from 'react';
import type { HamburgerMenuProps } from './types';

export function HamburgerMenu({ isOpen, onClose, onReset, onLogout }: HamburgerMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/30 z-40" aria-hidden="true" />
      )}

      {/* Slide-in panel */}
      <div
        ref={menuRef}
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-xl transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="navigation"
        aria-label="Application menu"
      >
        {/* Close button */}
        <div className="flex justify-end p-4">
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="text-gray-500 hover:text-gray-800 text-xl font-bold"
          >
            ✕
          </button>
        </div>

        <nav className="mt-4">
          <ul className="space-y-1">
            <li>
              <a
                ref={(el) => { if (el) el.setAttribute('ref', 'e127'); }}
                data-test="inventory-sidebar-link"
                href="/inventory.html"
                className="block px-8 py-3 text-gray-800 font-medium hover:bg-gray-50"
                onClick={onClose}
              >
                All Items
              </a>
            </li>
            <li>
              <a
                ref={(el) => { if (el) el.setAttribute('ref', 'e128'); }}
                data-test="about-sidebar-link"
                href="https://saucelabs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-8 py-3 text-gray-800 font-medium hover:bg-gray-50"
                onClick={onClose}
              >
                About
              </a>
            </li>
            <li>
              <button
                ref={(el) => { if (el) el.setAttribute('ref', 'e129'); }}
                data-test="logout-sidebar-link"
                onClick={onLogout}
                className="w-full text-left px-8 py-3 text-gray-800 font-medium hover:bg-gray-50"
              >
                Logout
              </button>
            </li>
            <li>
              <button
                ref={(el) => { if (el) el.setAttribute('ref', 'e130'); }}
                data-test="reset-sidebar-link"
                onClick={onReset}
                className="w-full text-left px-8 py-3 text-gray-800 font-medium hover:bg-gray-50"
              >
                Reset App State
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}

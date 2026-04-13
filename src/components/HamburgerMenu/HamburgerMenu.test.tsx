import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { HamburgerMenu } from './HamburgerMenu';

describe('HamburgerMenu', () => {
  it('renders menu items when open', () => {
    render(
      <HamburgerMenu
        isOpen={true}
        onClose={vi.fn()}
        onReset={vi.fn()}
        onLogout={vi.fn()}
      />
    );
    expect(screen.getByText('All Items')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Logout')).toBeInTheDocument();
    expect(screen.getByText('Reset App State')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(
      <HamburgerMenu isOpen={true} onClose={onClose} onReset={vi.fn()} onLogout={vi.fn()} />
    );
    fireEvent.click(screen.getByLabelText('Close menu'));
    expect(onClose).toHaveBeenCalled();
  });

  it('calls onLogout when Logout is clicked', () => {
    const onLogout = vi.fn();
    render(
      <HamburgerMenu isOpen={true} onClose={vi.fn()} onReset={vi.fn()} onLogout={onLogout} />
    );
    fireEvent.click(screen.getByText('Logout'));
    expect(onLogout).toHaveBeenCalled();
  });

  it('calls onReset when Reset App State is clicked', () => {
    const onReset = vi.fn();
    render(
      <HamburgerMenu isOpen={true} onClose={vi.fn()} onReset={onReset} onLogout={vi.fn()} />
    );
    fireEvent.click(screen.getByText('Reset App State'));
    expect(onReset).toHaveBeenCalled();
  });

  it('is hidden when isOpen is false', () => {
    render(
      <HamburgerMenu isOpen={false} onClose={vi.fn()} onReset={vi.fn()} onLogout={vi.fn()} />
    );
    const nav = screen.getByRole('navigation', { name: 'Application menu' });
    expect(nav).toHaveClass('-translate-x-full');
  });
});

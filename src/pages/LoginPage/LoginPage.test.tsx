import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LoginPage } from './LoginPage';
import { AuthProvider } from '@/context/AuthContext';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

function renderLogin() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    </MemoryRouter>
  );
}

beforeEach(() => {
  mockNavigate.mockClear();
  sessionStorage.clear();
});

describe('LoginPage', () => {
  it('renders username, password inputs and login button', () => {
    renderLogin();
    expect(screen.getByTestId('username')).toBeInTheDocument();
    expect(screen.getByTestId('password')).toBeInTheDocument();
    expect(screen.getByTestId('login-button')).toBeInTheDocument();
  });

  it('shows error when username is empty', () => {
    renderLogin();
    fireEvent.click(screen.getByTestId('login-button'));
    expect(screen.getByTestId('error')).toHaveTextContent('Username is required');
  });

  it('shows error when password is empty', () => {
    renderLogin();
    fireEvent.change(screen.getByTestId('username'), { target: { value: 'standard_user' } });
    fireEvent.click(screen.getByTestId('login-button'));
    expect(screen.getByTestId('error')).toHaveTextContent('Password is required');
  });

  it('shows locked out error for locked_out_user', () => {
    renderLogin();
    fireEvent.change(screen.getByTestId('username'), { target: { value: 'locked_out_user' } });
    fireEvent.change(screen.getByTestId('password'), { target: { value: 'secret_sauce' } });
    fireEvent.click(screen.getByTestId('login-button'));
    expect(screen.getByTestId('error')).toHaveTextContent('locked out');
  });

  it('shows invalid credentials error for wrong password', () => {
    renderLogin();
    fireEvent.change(screen.getByTestId('username'), { target: { value: 'standard_user' } });
    fireEvent.change(screen.getByTestId('password'), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByTestId('login-button'));
    expect(screen.getByTestId('error')).toHaveTextContent('do not match');
  });

  it('navigates to inventory on successful login', () => {
    renderLogin();
    fireEvent.change(screen.getByTestId('username'), { target: { value: 'standard_user' } });
    fireEvent.change(screen.getByTestId('password'), { target: { value: 'secret_sauce' } });
    fireEvent.click(screen.getByTestId('login-button'));
    expect(mockNavigate).toHaveBeenCalledWith('/inventory.html');
  });
});

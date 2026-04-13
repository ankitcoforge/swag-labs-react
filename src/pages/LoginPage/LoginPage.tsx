// SCRUM-20: Login page — username/password, validation, error messages
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { getErrorMessage, type AuthError } from '@/data/users';
import { cn } from '@/lib/utils';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const result = login(username, password);
    if (result.success) {
      navigate('/inventory.html');
    } else if (result.error) {
      setError(getErrorMessage(result.error as AuthError));
    }
  }

  return (
    <div className="min-h-screen bg-gray-light flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="bg-primary text-white text-center py-8 px-6 mb-6 rounded">
          <h1 className="text-3xl font-extrabold tracking-wide">Swag Labs</h1>
        </div>

        <form
          className="bg-white rounded shadow-md p-8 space-y-5"
          onSubmit={handleSubmit}
          noValidate
        >
          <div>
            <input
              data-test="username"
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={cn(
                'input-field',
                error && 'border-primary focus:ring-primary'
              )}
              aria-label="Username"
            />
          </div>
          <div>
            <input
              data-test="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={cn(
                'input-field',
                error && 'border-primary focus:ring-primary'
              )}
              aria-label="Password"
            />
          </div>

          {error && (
            <div
              data-test="error"
              className="flex items-center gap-2 bg-red-50 border border-primary text-primary text-sm rounded px-3 py-2"
              role="alert"
            >
              <span className="font-bold text-lg">✕</span>
              <span>{error}</span>
            </div>
          )}

          <button
            data-test="login-button"
            type="submit"
            className="btn-primary w-full uppercase tracking-widest"
          >
            Login
          </button>
        </form>

        {/* Accepted usernames hint */}
        <div className="mt-6 bg-white rounded shadow-sm p-4 text-xs text-gray-500">
          <p className="font-bold mb-1">Accepted usernames are:</p>
          <p>standard_user</p>
          <p>locked_out_user</p>
          <p>problem_user</p>
          <p>performance_glitch_user</p>
          <p>error_user</p>
          <p>visual_user</p>
          <p className="font-bold mt-2 mb-1">Password for all users:</p>
          <p>secret_sauce</p>
        </div>
      </div>
    </div>
  );
}

// SCRUM-23: User Account Types & Access Control — Multi-Profile Management
// 6 distinct user account types, all sharing password: secret_sauce

export type UserType =
  | 'standard_user'
  | 'locked_out_user'
  | 'problem_user'
  | 'performance_glitch_user'
  | 'error_user'
  | 'visual_user';

export interface User {
  username: string;
  password: string;
  type: UserType;
}

const PASSWORD = 'secret_sauce';

export const USERS: User[] = [
  { username: 'standard_user', password: PASSWORD, type: 'standard_user' },
  { username: 'locked_out_user', password: PASSWORD, type: 'locked_out_user' },
  { username: 'problem_user', password: PASSWORD, type: 'problem_user' },
  { username: 'performance_glitch_user', password: PASSWORD, type: 'performance_glitch_user' },
  { username: 'error_user', password: PASSWORD, type: 'error_user' },
  { username: 'visual_user', password: PASSWORD, type: 'visual_user' },
];

export type AuthError =
  | 'USERNAME_REQUIRED'
  | 'PASSWORD_REQUIRED'
  | 'LOCKED_OUT'
  | 'INVALID_CREDENTIALS';

export interface AuthResult {
  success: boolean;
  user?: User;
  error?: AuthError;
}

// SCRUM-20: Authentication logic
export function authenticate(username: string, password: string): AuthResult {
  if (!username) return { success: false, error: 'USERNAME_REQUIRED' };
  if (!password) return { success: false, error: 'PASSWORD_REQUIRED' };

  const user = USERS.find((u) => u.username === username);

  if (!user || user.password !== password) {
    return { success: false, error: 'INVALID_CREDENTIALS' };
  }

  if (user.type === 'locked_out_user') {
    return { success: false, error: 'LOCKED_OUT' };
  }

  return { success: true, user };
}

export function getErrorMessage(error: AuthError): string {
  switch (error) {
    case 'USERNAME_REQUIRED':
      return 'Epic sadface :-( Username is required';
    case 'PASSWORD_REQUIRED':
      return 'Epic sadface :-( Password is required';
    case 'LOCKED_OUT':
      return 'Epic sadface :-( Sorry, this user has been locked out.';
    case 'INVALID_CREDENTIALS':
      return 'Epic sadface :-( Username and password do not match any user in this service';
  }
}

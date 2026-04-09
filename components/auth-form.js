'use client';
import { auth } from '@/actions/auth-actions';
import Link from 'next/link';
import { useFormState } from 'react-dom';

export default function AuthForm({ mode }) {
  const [formState, formAction] = useFormState(auth.bind(null, mode), {});

  return (
    <form id="auth-form" action={formAction}>
      <div>
        <img src="/images/auth-icon.jpg" alt="A lock icon" />
      </div>
      <p>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" />
      </p>
      <p>
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" />
      </p>
      {formState.errors && (
        <ul id="form-errors">
          {Object.keys(formState.errors).map(key => (
            <li key={key}>{formState.errors[key]}</li>
          ))}
        </ul>
      )}
      <p>
        <button type="submit">{mode == 'signup' ? 'Create Account' : 'login'}</button>
      </p>
      <p>
        {mode == 'signup' && <Link href="?mode=login">Login with existing account.</Link>}
        {mode == 'login' && <Link href="?mode=signup">Create new account.</Link>}
      </p>
    </form>
  );
}

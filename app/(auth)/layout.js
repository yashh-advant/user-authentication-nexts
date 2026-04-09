import { logout } from '@/actions/auth-actions';

function AuthRootLayout({ children }) {
  return (
    <>
      <header id="auth-header">
        <p>Welcome back !</p>
        <form action={logout}>
          <button>Logout</button>
        </form>
      </header>
      {children}
    </>
  );
}

export default AuthRootLayout;

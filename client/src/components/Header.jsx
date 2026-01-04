import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-gray-900 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">Razor Edge</h1>
      <nav className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/picks">Picks</Link>
        {['premium', 'free'].includes(user.role) && (
          <Link to="/analytics">Analytics</Link>
        )}
        {user.role === 'admin' && <Link to="/admin">Admin</Link>}
        {user.role === 'guest' ? (
          <Link to="/login">Login</Link>
        ) : (
          <button onClick={logout}>Logout</button>
        )}
      </nav>
    </header>
  );
}

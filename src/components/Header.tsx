
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../hooks';
import { logout } from '../features/auth/authSlice';

export default function Header() {
  const { user } = useAppSelector(s => s.auth);
  const loc = useLocation();
  const nav = useNavigate();
  const dispatch = useAppDispatch();

  return (
    <header className="bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/home" className="text-2xl font-bold flex items-center gap-2">
          🛒 <span className="hidden sm:inline">Shopping List</span>
        </Link>
        <nav className="flex gap-8 text-lg items-center">
          <Link to="/home" className={loc.pathname==='/home'?'font-semibold':''}>Home</Link>
          <Link to="/lists" className={loc.pathname==='/lists'?'font-semibold':''}>Lists</Link>
          {!user && <Link to="/login" className={loc.pathname==='/login'?'font-semibold':''}>Login</Link>}
          {!user && <Link to="/register" className={loc.pathname==='/register'?'font-semibold':''}>Register</Link>}
          {user && (
            <button
              onClick={() => { dispatch(logout()); nav('/login'); }}
              className="px-3 py-1 rounded bg-purple-500 text-white"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

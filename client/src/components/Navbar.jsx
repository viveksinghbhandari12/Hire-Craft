import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`;

export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6"
    >
      <nav className="mx-auto mt-4 max-w-6xl glass-strong px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="font-display font-semibold text-lg text-white tracking-tight">
          Resume<span className="text-accent-glow">AI</span>
        </Link>

        <div className="hidden sm:flex items-center gap-8">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
          )}
        </div>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="hidden md:inline text-xs text-slate-500 truncate max-w-[140px]">
                {user?.name}
              </span>
              <button
                type="button"
                onClick={logout}
                className="text-sm text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="text-sm font-medium bg-accent hover:bg-accent-glow text-white px-4 py-2 rounded-xl transition-colors"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
    </motion.header>
  );
}

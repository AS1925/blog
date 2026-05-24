import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="site-nav">
      <Link to="/" className="brand" aria-label="Ani Blog home">
        <span className="brand-mark">A</span>
        <span>Ani Blog</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>Feed</NavLink>
        {isAuthenticated ? (
          <>
            <NavLink to="/my-posts" className={({ isActive }) => (isActive ? 'active' : '')}>My Posts</NavLink>
            <NavLink to="/create" className="nav-action">Write</NavLink>
            <span className="nav-user">{user?.username}</span>
            <button type="button" onClick={handleLogout} className="link-button">Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>Login</NavLink>
            <NavLink to="/register" className="nav-action">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

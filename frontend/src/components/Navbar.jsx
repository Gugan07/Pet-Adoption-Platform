import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🐾 Pet Adoption
        </Link>
        <ul className="nav-menu">
          <li><Link to="/">Home</Link></li>
          {user ? (
            <>
              {user.role === 'shelter' ? (
                <>
                  <li><Link to="/shelter/dashboard">Dashboard</Link></li>
                  <li><Link to="/shelter/add-pet">Add Pet</Link></li>
                </>
              ) : (
                <li><Link to="/user/dashboard">My Applications</Link></li>
              )}
              <li><span className="user-name">Hi, {user.name}</span></li>
              <li><button onClick={handleLogout} className="btn-logout">Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

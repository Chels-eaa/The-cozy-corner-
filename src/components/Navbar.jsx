import { Link , useNavigate } from 'react-router';
import {useContext} from 'react';
import { AuthContext } from '../AuthContext';



function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const navigate  = useNavigate();

    function handleLogout() {       
        logout();
        navigate('/login');
    }


  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/posts">Blog</Link>
      <Link to="/contact">Contact</Link>
        {user ? (
            <>
            <span>Welcome, {user.username}</span>
            <button onClick={logout}>Logout</button>
            </>
        ) : (
            <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            </>
        )}
       
    </nav>
  );
}

export default Navbar;
                                
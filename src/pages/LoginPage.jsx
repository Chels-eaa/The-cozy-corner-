import { useState, useContext } from 'react';
import { useNavigate , Navigate  } from 'react-router';
import { AuthContext } from '../AuthContext';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState({});
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [location, setLocation] = useState();
  const [redirectTo, setRedirectTo] = useState('/posts');

  if (user) return <Navigate to={redirectTo} replace  />;

  function validateForm() {
    const errors = {};
    if (username.trim() . length  < 6) errors.username = 'Username must be at least 6 characters long.';
    if (password.trim() . length  < 8) errors.password = 'Password must be at least 8 characters long.';
    setError(errors);
    return Object.keys(errors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const isValid = validateForm();
    if (!isValid) return;

    if (username.trim() === '' || password.trim() === '') {
      return;
    }

    login({ username: username.trim()});
    navigate(redirectTo, { replace: true });
  }


  if (user) {
    return <Navigate to='/posts' />;
  }

  return (
    <section className="login-page">
      <h1>Welcome Back</h1>
      <p>Log in to join the conversation.</p>

      <form onSubmit={handleSubmit}>
        <label>
          Username
          <input
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>

        <button type="submit">Login</button>
      </form>
    </section>
  );
}

export default LoginPage;
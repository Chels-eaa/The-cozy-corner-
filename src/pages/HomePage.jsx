import { Link } from 'react-router';
import { useContext } from 'react';
import { AuthContext } from '../AuthContext';

function HomePage() {
  const { user } = useContext(AuthContext);

  return (
    <section className="home-hero">
      <p className="eyebrow">WELCOME TO THE COZY CORNER</p>
      <h1>A little space for stories and inspiration</h1>
      <p>
        Discover insightful articles and engaging content. Read the latest
        posts, then log in to join the conversation in the comments.
      </p>
      <div className="cta-buttons">
        <Link to="/posts" className="btn btn-primary">Explore Blog</Link>
        {user ? (
          <span className="btn btn-outline">Hi, {user.username}</span>
        ) : (
          <Link to="/login" className="btn btn-outline">Login</Link>
        )}
      </div>
    </section>
  );
}

export default HomePage;
            


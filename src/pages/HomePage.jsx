import {Link} from 'react-router';
import {useContext} from 'react';
import { AuthContext } from '../AuthContext';   

function HomePage() {

    const { user } = useContext(AuthContext);

    return (
        <section className="home-page">
            <h1>Welcome to my  Blog</h1>
            <p>Discover insightful articles and engaging content.</p>
            {user ? (
                <p>Welcome back, {user.username}!</p>
            ) : (
                <p>
                    <Link to="/login">Log in</Link> or <Link to="/register">Register</Link> to join the conversation.
                </p>
            )}
        </section>
    );
}       
export default HomePage;
            


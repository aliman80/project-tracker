import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { login } from '../utils/storage';
import './Auth.css';

const Login = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        try {
            const user = login(email, password);
            onLogin(user);
            navigate('/dashboard');
        } catch (err) {
            setError('Login failed. Please try again.');
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-background"></div>

            <div className="auth-container">
                <div className="auth-card card-glass">
                    <div className="auth-header">
                        <div className="auth-icon">
                            <LogIn size={32} />
                        </div>
                        <h1 className="auth-title">Welcome Back</h1>
                        <p className="auth-subtitle">Sign in to manage your projects</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        {error && (
                            <div className="auth-error">
                                {error}
                            </div>
                        )}

                        <div className="input-group">
                            <label htmlFor="email" className="input-label">Email</label>
                            <input
                                id="email"
                                type="email"
                                className="input"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password" className="input-label">Password</label>
                            <input
                                id="password"
                                type="password"
                                className="input"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                            />
                        </div>

                        <button type="submit" className="btn btn-primary w-full">
                            <LogIn size={20} />
                            Sign In
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p className="text-secondary">
                            Don't have an account?{' '}
                            <Link to="/register" className="auth-link">Sign up</Link>
                        </p>
                    </div>
                </div>

                <div className="auth-demo-info card-glass">
                    <p className="text-secondary text-center">
                        <strong>Demo:</strong> Use any email and password to login
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;

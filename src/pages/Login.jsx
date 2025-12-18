import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin, ArrowRight } from 'lucide-react';

const Login = () => {
    const location = useLocation();
    const selectedRole = location.state?.selectedRole || 'Citizen';

    const [isSignUp, setIsSignUp] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState(selectedRole);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        if (isSignUp) {
            const res = register(username, password, role);
            if (res.success) {
                // Switch to login mode and show success message
                setIsSignUp(false);
                setPassword(''); // Clear password for security
                setSuccessMessage('Account created successfully! Please sign in with your credentials.');
            } else {
                setError(res.message);
            }
        } else {
            const res = login(username, password);
            if (res.success) {
                navigate('/dashboard');
            } else {
                setError(res.message);
            }
        }
    };

    const toggleMode = () => {
        setIsSignUp(!isSignUp);
        setError('');
        setSuccessMessage('');
        setUsername('');
        setPassword('');
    };

    return (
        <div className="login-page">
            <div className="login-decor-blob blob-1"></div>
            <div className="login-decor-blob blob-2"></div>
            <div className="login-decor-blob blob-3"></div>

            <div className="login-container animate-fade-in">
                <div className="login-card">
                    <div className="login-header">
                        <div className="logo-icon-wrapper">
                            <MapPin size={32} />
                        </div>
                        <h1 className="app-title">{selectedRole === 'Admin' ? 'Admin Login' : 'CitySense'}</h1>
                        <p className="app-subtitle">
                            {selectedRole === 'Admin'
                                ? 'Access your administrative control panel'
                                : 'Community Priority Civic Issue Tracker'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="login-form">
                        {error && <div className="auth-error">{error}</div>}
                        {successMessage && <div className="auth-success">{successMessage}</div>}

                        <div className="form-group">
                            <label className="input-label">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                className="input-field"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="input-label">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="input-field"
                                required
                            />
                        </div>

                        {isSignUp && (
                            <div className="form-group animate-slide-down">
                                <label className="input-label">Role</label>
                                <div className="role-selector">
                                    <button
                                        type="button"
                                        className="role-btn active"
                                        disabled
                                    >
                                        Citizen
                                    </button>
                                </div>
                                <p className="text-xs text-slate-400 mt-2">
                                    New accounts are limited to Citizen access.
                                </p>
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary btn-block btn-lg group mt-4">
                            <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
                            <ArrowRight size={18} className="icon-arrow" />
                        </button>
                    </form>

                    {selectedRole !== 'Admin' && (
                        <div className="auth-footer">
                            <button onClick={toggleMode} className="toggle-auth-btn">
                                {isSignUp ? 'Already have an account? Sign In' : 'New to CitySense? Sign Up'}
                            </button>
                        </div>
                    )}

                    <p className="copyright">
                        &copy; 2025 CitySense Inc. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;

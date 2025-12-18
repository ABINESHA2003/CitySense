import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, MapPin, LayoutDashboard, PlusCircle, List, Shield, User, ChevronDown, ArrowLeft } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [showProfileDropdown, setShowProfileDropdown] = useState(false);

    if (!user && location.pathname === '/') return null;

    const handleLogout = () => {
        const confirmed = window.confirm('Are you sure you want to logout?');
        if (confirmed) {
            logout();
            navigate('/');
            setShowProfileDropdown(false);
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-left">
                    {!user && location.pathname === '/login' && (
                        <button
                            className="back-btn"
                            onClick={() => navigate('/')}
                        >
                            <ArrowLeft size={20} />
                            <span>Back</span>
                        </button>
                    )}
                </div>

                <div className="navbar-center">
                    <Link to="/dashboard" className="navbar-brand">
                        <div className="brand-icon">
                            <MapPin size={20} />
                        </div>
                        <span>CitySense</span>
                    </Link>
                </div>

                <div className="navbar-right">
                    {user && (
                        <>
                            <div className="nav-links">
                                <Link to="/dashboard" className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>
                                    <LayoutDashboard size={18} />
                                    <span className="link-text">Dashboard</span>
                                </Link>
                                <Link to="/issues" className={`nav-link ${location.pathname === '/issues' ? 'active' : ''}`}>
                                    <List size={18} />
                                    <span className="link-text">Issues</span>
                                </Link>
                                {user.role === 'Citizen' && (
                                    <Link to="/report" className={`nav-link ${location.pathname === '/report' ? 'active' : ''}`}>
                                        <PlusCircle size={18} />
                                        <span className="link-text">Report</span>
                                    </Link>
                                )}
                                {user.role === 'Admin' && (
                                    <Link to="/admin" className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}>
                                        <Shield size={18} />
                                        <span className="link-text">Admin</span>
                                    </Link>
                                )}
                            </div>

                            <div className="profile-dropdown">
                                <button
                                    className="profile-trigger"
                                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                                >
                                    <User size={18} />
                                    <span>{user.username}</span>
                                    <ChevronDown size={16} className={`chevron ${showProfileDropdown ? 'open' : ''}`} />
                                </button>
                                {showProfileDropdown && (
                                    <div className="dropdown-menu">
                                        <Link
                                            to="/profile"
                                            className="dropdown-item"
                                            onClick={() => setShowProfileDropdown(false)}
                                        >
                                            <User size={16} />
                                            <span>Profile</span>
                                        </Link>
                                        <button
                                            className="dropdown-item logout-item"
                                            onClick={handleLogout}
                                        >
                                            <LogOut size={16} />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

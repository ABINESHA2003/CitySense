import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users, Shield, ArrowRight } from 'lucide-react';

const RoleSelection = () => {
    const [selectedRole, setSelectedRole] = useState('Citizen');
    const navigate = useNavigate();

    const handleContinue = () => {
        // Navigate to login page with selected role
        navigate('/login', { state: { selectedRole } });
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
                        <h1 className="app-title">CitySense</h1>
                        <p className="app-subtitle">
                            Community Priority Civic Issue Tracker
                        </p>
                    </div>

                    <div className="role-selection-content">
                        <h2 className="role-selection-title">Select Your Role</h2>
                        <p className="role-selection-subtitle">Choose how you want to access CitySense</p>

                        <div className="role-cards">
                            <button
                                className={`role-card ${selectedRole === 'Citizen' ? 'active' : ''}`}
                                onClick={() => setSelectedRole('Citizen')}
                            >
                                <div className="role-card-icon">
                                    <Users size={32} />
                                </div>
                                <h3 className="role-card-title">Citizen</h3>
                                <p className="role-card-desc">
                                    Report issues, vote on priorities, and track community concerns
                                </p>
                            </button>

                            <button
                                className={`role-card ${selectedRole === 'Admin' ? 'active' : ''}`}
                                onClick={() => setSelectedRole('Admin')}
                            >
                                <div className="role-card-icon">
                                    <Shield size={32} />
                                </div>
                                <h3 className="role-card-title">Admin</h3>
                                <p className="role-card-desc">
                                    Manage issues, update statuses, and oversee community reports
                                </p>
                            </button>
                        </div>

                        <button
                            onClick={handleContinue}
                            className="btn btn-primary btn-block btn-lg group mt-4"
                        >
                            <span>Continue as {selectedRole}</span>
                            <ArrowRight size={18} className="icon-arrow" />
                        </button>
                    </div>

                    <p className="copyright">
                        &copy; 2025 CitySense Inc. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RoleSelection;

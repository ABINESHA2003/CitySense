import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const PrivateRoute = () => {
    const { user } = useAuth();
    return user ? <Outlet /> : <Navigate to="/" />;
};

export const AdminRoute = () => {
    const { user } = useAuth();
    return user && user.role === 'Admin' ? <Outlet /> : <Navigate to="/dashboard" />;
};

export const CitizenRoute = () => {
    const { user } = useAuth();
    return user && user.role === 'Citizen' ? <Outlet /> : <Navigate to="/dashboard" />;
};

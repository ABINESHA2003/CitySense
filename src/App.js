import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import RoleSelection from './pages/RoleSelection';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ReportIssue from './pages/ReportIssue';
import IssueList from './pages/IssueList';
import AdminPanel from './pages/AdminPanel';
import Profile from './pages/Profile';
import MapPage from './pages/MapPage';
import { PrivateRoute, AdminRoute, CitizenRoute } from './components/Auth/RouteGuard';
import './App.css';

function App() {
  return (
    <div className="app-wrapper pb-20">
      <Navbar />
      <Routes>
        <Route path="/" element={<RoleSelection />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/issues" element={<IssueList />} />
          <Route path="/profile" element={<Profile />} />

          {/* Citizen Only Routes */}
          <Route element={<CitizenRoute />}>
            <Route path="/report" element={<ReportIssue />} />
          </Route>

          {/* Admin Routes */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminPanel />} />
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;

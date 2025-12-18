import React from 'react';
import IssueMap from '../components/UI/IssueMap';

const MapPage = () => {
    return (
        <div className="container page-content animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">City View 🗺️</h1>
                <p className="page-subtitle">Real-time visualization of reported issues across the zone.</p>
            </div>

            <IssueMap />
        </div>
    );
};

export default MapPage;

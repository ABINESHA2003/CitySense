import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useIssues } from '../context/IssueContext';
import { User, Shield, Lock, MapPin } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();
    const { issues } = useIssues();

    // Filter issues reported by this user
    const myIssues = issues.filter(issue => issue.createdBy === user.username);

    return (
        <div className="container page-content animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">My Profile</h1>
            </div>

            <div className="action-grid" style={{ gridTemplateColumns: 'minmax(300px, 1fr) 2fr', alignItems: 'start' }}>

                {/* User Card */}
                <div className="card profile-card">
                    <div className="profile-header text-center">
                        <div className="profile-avatar">
                            <span className="avatar-initial">{user.username.charAt(0).toUpperCase()}</span>
                        </div>
                        <h2 className="profile-name">{user.username}</h2>
                        <div className="profile-badge">
                            {user.role === 'Admin' ? <Shield size={14} /> : <User size={14} />}
                            {user.role}
                        </div>
                    </div>

                    <div className="profile-stats">
                        <div className="p-stat">
                            <span className="p-val">{myIssues.length}</span>
                            <span className="p-label">Reported</span>
                        </div>
                        <div className="p-stat">
                            <span className="p-val">{myIssues.filter(i => i.status === 'Resolved').length}</span>
                            <span className="p-label">Resolved</span>
                        </div>
                    </div>
                </div>

                {/* My Issues List */}
                <div className="card">
                    <h3 className="section-title mb-4">My Activity History</h3>

                    {myIssues.length === 0 ? (
                        <div className="empty-state-mini">
                            <p className="text-muted">You haven't reported any issues yet.</p>
                        </div>
                    ) : (
                        <div className="my-issues-list">
                            {myIssues.map(issue => (
                                <div key={issue.id} className="mini-issue-item">
                                    <div className={`status-dot ${issue.status.toLowerCase().replace(' ', '-')}`}></div>
                                    <div className="mini-issue-content">
                                        <h4>{issue.title}</h4>
                                        <span className="mini-meta">{new Date(issue.createdAt).toLocaleDateString()} • {issue.category}</span>
                                    </div>
                                    <div className="mini-issue-status">
                                        {issue.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Profile;

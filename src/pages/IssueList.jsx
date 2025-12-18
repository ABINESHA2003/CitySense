import React from 'react';
import { useIssues } from '../context/IssueContext';
import { useAuth } from '../context/AuthContext';
import { ThumbsUp, MapPin, Clock, AlertTriangle, CheckCircle, Activity, Lightbulb, CloudRain, Trash2, Droplets } from 'lucide-react';

const CategoryIcon = ({ type }) => {
    switch (type) {
        case 'Streetlight': return <Lightbulb size={20} className="icon-amber-text" />;
        case 'Garbage': return <Trash2 size={20} className="icon-stone-text" />;
        case 'Water': return <Droplets size={20} className="icon-blue-text" />;
        case 'Road': return <AlertTriangle size={20} className="icon-orange-text" />;
        case 'Drainage': return <CloudRain size={20} className="icon-cyan-text" />;
        default: return <Activity size={20} className="icon-slate-text" />;
    }
};

const SeverityBadge = ({ level }) => {
    return (
        <span className={`badge severity-${level.toLowerCase()}`}>
            {level} Priority
        </span>
    );
};

const StatusBadge = ({ status }) => {
    const statusClass = status.toLowerCase().replace(' ', '-');
    return (
        <span className={`badge status-${statusClass}`}>
            {status}
        </span>
    );
};

const IssueList = () => {
    const { issues, upvoteIssue } = useIssues();
    const { user } = useAuth();

    const sortedIssues = [...issues].sort((a, b) => b.cpi - a.cpi);

    return (
        <div className="container page-content animate-fade-in">
            <div className="list-header">
                <div>
                    <h1 className="page-title">Community Issues</h1>
                    <p className="page-subtitle">
                        Issues ranked by Community Priority Index (CPI). Upvote urgent problems.
                    </p>
                </div>
                <div className="count-badge">
                    Showing {issues.length} Issues
                </div>
            </div>

            {issues.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon-wrapper">
                        <Activity size={32} />
                    </div>
                    <h3 className="empty-title">No issues reported yet</h3>
                    <p className="empty-desc">Be the first to report a problem in your area.</p>
                </div>
            ) : (
                <div className="issue-feed">
                    {sortedIssues.map((issue, index) => (
                        <div key={issue.id} className="issue-card card">
                            <div className="rank-badge">
                                #{index + 1} CPI: {issue.cpi.toFixed(1)}
                            </div>

                            <div className="issue-content">
                                <div className="issue-header">
                                    <div className="category-wrapper">
                                        <CategoryIcon type={issue.category} />
                                    </div>
                                    <div>
                                        <h3 className="issue-title">
                                            {issue.title}
                                        </h3>
                                        <div className="issue-meta">
                                            <span>{issue.category}</span>
                                            <span>•</span>
                                            <span className="location-meta">
                                                <MapPin size={12} />
                                                {issue.location ? `${issue.location.lat.toFixed(3)}, ${issue.location.lng.toFixed(3)}` : 'No Location'}
                                            </span>
                                            <span>•</span>
                                            <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>

                                {issue.image && (
                                    <div className="issue-image-container">
                                        <img src={issue.image} alt={issue.title} className="issue-list-img" />
                                    </div>
                                )}

                                <p className="issue-desc">
                                    {issue.description}
                                </p>

                                <div className="issue-tags">
                                    <SeverityBadge level={issue.severity} />
                                    <StatusBadge status={issue.status} />
                                    <span className="reporter-name">
                                        Reported by {issue.createdBy}
                                    </span>
                                </div>
                            </div>

                            <div className="vote-section">
                                <button
                                    onClick={() => upvoteIssue(issue.id)}
                                    className="vote-btn group"
                                    title="Upvote to increase priority"
                                >
                                    <div className="vote-icon-wrapper">
                                        <ThumbsUp size={24} />
                                    </div>
                                    <span className="vote-count">{issue.upvotes}</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default IssueList;

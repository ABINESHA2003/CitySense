import React from 'react';
import { Link } from 'react-router-dom';
import { useIssues } from '../context/IssueContext';
import { useAuth } from '../context/AuthContext';
import { AlertCircle, CheckCircle, Clock, ArrowRight, Activity, Plus } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
    <div className="stat-card">
        <div className="stat-content">
            <div>
                <p className="stat-title">{title}</p>
                <h3 className="stat-value">{value}</h3>
            </div>
            <div className={`stat-icon ${colorClass}`}>
                <Icon size={24} />
            </div>
        </div>
    </div>
);

const Dashboard = () => {
    const { issues } = useIssues();
    const { user } = useAuth();

    const totalIssues = issues.length;
    const highPriority = issues.filter(i => i.severity === 'High' && i.status !== 'Resolved').length;
    const resolved = issues.filter(i => i.status === 'Resolved').length;
    const openIssues = issues.filter(i => i.status === 'Open').length;

    return (
        <div className="container dashboard-page animate-fade-in">
            <div className="dashboard-header">
                <h1 className="page-title">
                    Welcome back, {user?.username}
                </h1>
                <p className="page-subtitle">
                    Report local issues. Let the community decide priority.
                    Together we make our city better.
                </p>
            </div>

            <div className="stats-grid">
                <StatCard
                    title="Total Issues"
                    value={totalIssues}
                    icon={Activity}
                    colorClass="icon-blue"
                />
                <StatCard
                    title="High Priority"
                    value={highPriority}
                    icon={AlertCircle}
                    colorClass="icon-red"
                />
                <StatCard
                    title="Resolved"
                    value={resolved}
                    icon={CheckCircle}
                    colorClass="icon-green"
                />
                <StatCard
                    title="Open Issues"
                    value={openIssues}
                    icon={Clock}
                    colorClass="icon-amber"
                />
            </div>

            <div className="action-grid">
                {user.role === 'Citizen' && (
                    <div className="action-card bg-white">
                        <div className="action-icon-wrapper blue-bg">
                            <Plus size={32} />
                        </div>
                        <h3 className="action-title">Spot a problem?</h3>
                        <p className="action-desc">
                            Report issues like potholes, streetlights, or drainage problems in seconds.
                        </p>
                        <Link to="/report" className="btn btn-primary">
                            Report an Issue <ArrowRight size={18} />
                        </Link>
                    </div>
                )}

                <div className="action-card promo-bg">
                    <h3 className="action-title text-white">Community Priorities</h3>
                    <p className="action-desc text-white-dim">
                        See what matters most to your neighbors. Vote on issues to help authorities prioritize.
                    </p>
                    <Link to="/issues" className="link-light">
                        View Issue List <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

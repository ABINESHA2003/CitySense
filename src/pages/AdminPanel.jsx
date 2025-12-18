import React from 'react';
import { useIssues } from '../context/IssueContext';
import { Clock, CheckCircle, AlertCircle, Trash2, Edit2 } from 'lucide-react';

const AdminPanel = () => {
    const { issues, updateStatus } = useIssues();

    const sortedIssues = [...issues].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const handleStatusChange = (id, newStatus) => {
        updateStatus(id, newStatus);
    };

    const StatusSelector = ({ issue }) => (
        <div className="select-wrapper">
            <select
                value={issue.status}
                onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                className={`status-select status-${issue.status.toLowerCase().replace(' ', '-')}`}
            >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
            </select>
        </div>
    );

    return (
        <div className="container page-content animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Admin Control Center</h1>
                <p className="page-subtitle">
                    Manage issue statuses and track resolution progress.
                </p>
            </div>

            <div className="card table-card">
                <div className="table-responsive">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Issue</th>
                                <th>Category</th>
                                <th>Severity</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedIssues.map(issue => (
                                <tr key={issue.id}>
                                    <td className="cell-issue">
                                        <div className="table-issue-main">
                                            {issue.image && (
                                                <div className="table-issue-image">
                                                    <img src={issue.image} alt={issue.title} />
                                                </div>
                                            )}
                                            <div className="table-issue-text">
                                                <div className="table-issue-title" title={issue.title}>{issue.title}</div>
                                                <div className="table-issue-desc" title={issue.description}>{issue.description}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{issue.category}</td>
                                    <td>
                                        <span className={`badge severity-${issue.severity.toLowerCase()}`}>
                                            {issue.severity}
                                        </span>
                                    </td>
                                    <td className="text-muted">
                                        {new Date(issue.createdAt).toLocaleDateString()}
                                    </td>
                                    <td>
                                        <StatusSelector issue={issue} />
                                    </td>
                                </tr>
                            ))}
                            {sortedIssues.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="empty-table-msg">
                                        No issues found to manage.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;

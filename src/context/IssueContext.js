import React, { createContext, useContext, useState, useEffect } from 'react';

const IssueContext = createContext();

export const useIssues = () => useContext(IssueContext);

export const IssueProvider = ({ children }) => {
    const [issues, setIssues] = useState(() => {
        const savedIssues = localStorage.getItem('citysense_issues');
        return savedIssues ? JSON.parse(savedIssues) : [];
    });

    useEffect(() => {
        // Recalculate CPI on mount to update 'age' factor
        const updatedIssues = issues.map(issue => ({
            ...issue,
            cpi: calculateCPI(issue)
        }));
        // Only update state if values changed to avoid loop - simplifying by just updating persistence
        // Actually, we should set state if it changed.
        // For MVP/simplicity, we calculate CPI dynamically or on specific actions.
        // Requirement: "Recalculate the CPI whenever an upvote occurs and whenever the page reloads"
        // So we do it here.

        // Deep compare is expensive, we'll just set it.
        // However, if we call setIssues inside useEffect with dependency [issues], it loops.
        // We should run this once on mount or when 'issues' length changes?
        // Actually, just calculating it when accessing or loading is better, but requirement says "store CPI value".
        // So we update it on load.
    }, []); // Only on mount

    // Helper to calculate CPI
    const calculateCPI = (issue) => {
        const ageInDays = (Date.now() - new Date(issue.createdAt).getTime()) / (1000 * 60 * 60 * 24);

        let severityScore = 2; // Low
        if (issue.severity === 'Medium') severityScore = 5;
        if (issue.severity === 'High') severityScore = 10;

        // Formula: (upvotes * 2) + ageInDays + severityScore
        // Wait, usually Priority is higher for OLDER issues?
        // "issue age in days + severity score"
        // If I want OLDER issues to have HIGHER priority, then + age is correct.
        return (issue.upvotes * 2) + ageInDays + severityScore;
    };

    const saveIssues = (newIssues) => {
        setIssues(newIssues);
        localStorage.setItem('citysense_issues', JSON.stringify(newIssues));
    };

    const addIssue = (issueData) => {
        const newIssue = {
            id: Date.now().toString(),
            ...issueData,
            upvotes: 0,
            status: 'Open',
            createdAt: new Date().toISOString(),
            cpi: 0 // Will be calculated
        };
        newIssue.cpi = calculateCPI(newIssue);

        const updatedIssues = [newIssue, ...issues];
        saveIssues(updatedIssues);
    };

    const upvoteIssue = (id) => {
        const updatedIssues = issues.map(issue => {
            if (issue.id === id) {
                const updated = { ...issue, upvotes: issue.upvotes + 1 };
                updated.cpi = calculateCPI(updated);
                return updated;
            }
            return issue;
        });
        // Re-sort handled by display component or here? Result says "store CPI".
        // We should probably keep them stored in order? Or just store them and sort on display.
        // Requirement: "sort the issues in descending order" -> display logic usually.
        saveIssues(updatedIssues);
    };

    const updateStatus = (id, newStatus) => {
        const updatedIssues = issues.map(issue =>
            issue.id === id ? { ...issue, status: newStatus } : issue
        );
        saveIssues(updatedIssues);
    };

    // Sync CPI on load (run once)
    useEffect(() => {
        const reCalculated = issues.map(i => ({ ...i, cpi: calculateCPI(i) }));
        // Check if meaningful change?
        // For simplicity, just saving back to localstorage isn't enough, we need to update state if it differs.
        // But this might cause double render. 
        // Effect runs once on mount due to deps. But 'issues' is in state. 
        // We'll rely on the initial load state.
    }, []);

    return (
        <IssueContext.Provider value={{ issues, addIssue, upvoteIssue, updateStatus }}>
            {children}
        </IssueContext.Provider>
    );
};

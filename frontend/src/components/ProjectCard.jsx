import React, { useState } from 'react';
import StatusDropdown from './StatusDropdown';

const ProjectCard = ({ project, onStatusChange }) => {
    const [updating, setUpdating] = useState(false);

    const {
        id,
        project_name,
        client_name,
        deadline,
        due_amount,
        status,
        delivered_at,
        total_amount,
        advance_paid
    } = project;

    // UX Rule: Dropdown shows ONLY valid transitions based on current status
    const getAllowedTransitions = (current) => {
        switch (current) {
            case 'in_progress':
                return ['on_hold', 'completed', 'cancelled'];
            case 'on_hold':
                return ['in_progress', 'completed', 'cancelled'];
            default:
                return []; // completed and cancelled are final
        }
    };

    const handleStatusChange = async (newStatus) => {
        setUpdating(true);
        try {
            await onStatusChange(id, newStatus);
        } catch (error) {
            console.error("Failed to update status", error);
            alert("Failed to update status: " + error.message);
        } finally {
            setUpdating(false);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    return (
        <div className={`project-card ${status === 'completed' ? 'card-completed' : ''}`}>
            <div className="card-header">
                <div>
                    <h3 className="project-name">{project_name}</h3>
                    <p className="client-name">{client_name}</p>
                </div>
                <div className="status-container">
                    {updating ? (
                        <span className="loading-spinner">Updating...</span>
                    ) : (
                        <StatusDropdown
                            currentStatus={status}
                            allowedTransitions={getAllowedTransitions(status)}
                            onStatusChange={handleStatusChange}
                            disabled={updating}
                        />
                    )}
                </div>
            </div>

            <div className="card-body">
                <div className="info-row">
                    <div className="info-group">
                        <label>Deadline</label>
                        <span>{formatDate(deadline)}</span>
                    </div>
                    <div className="info-group">
                        <label>Due Amount</label>
                        <span className={due_amount > 0 ? 'text-warning' : 'text-success'}>
                            {formatCurrency(due_amount)}
                        </span>
                    </div>
                </div>

                {status === 'completed' && delivered_at && (
                    <div className="delivery-info">
                        Delivered on {formatDate(delivered_at)}
                    </div>
                )}

                <div className="progress-bar-container">
                    <div className="progress-label">
                        <span>Paid: {formatCurrency(advance_paid)}</span>
                        <span>Total: {formatCurrency(total_amount)}</span>
                    </div>
                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{ width: `${Math.min((advance_paid / total_amount) * 100, 100)}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;

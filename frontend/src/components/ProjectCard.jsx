import React, { useState } from 'react';
import StatusDropdown from './StatusDropdown';
import { formatINR } from '../utils/currency';

const ProjectCard = ({ project, onStatusChange, onPaymentUpdate }) => {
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

    const allStatuses = ['in_progress', 'on_hold', 'completed', 'cancelled'];

    const handleUpdatePayment = () => {
        const newAmount = window.prompt(`Update advance paid for ${project_name}:`, advance_paid);
        if (newAmount !== null) {
            const parsed = parseFloat(newAmount);
            if (!isNaN(parsed)) {
                onPaymentUpdate(id, parsed);
            } else {
                alert("Please enter a valid number");
            }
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
                            allowedTransitions={allStatuses}
                            onStatusChange={handleStatusChange}
                            disabled={updating || status === 'completed'}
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
                            {formatINR(due_amount)}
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
                        <span>
                            Paid: {formatINR(advance_paid)}
                            <button
                                onClick={handleUpdatePayment}
                                style={{ marginLeft: '8px', padding: '2px 6px', fontSize: '10px', cursor: 'pointer' }}
                                title="Update Payment"
                            >
                                Edit
                            </button>
                        </span>
                        <span>Total: {formatINR(total_amount)}</span>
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

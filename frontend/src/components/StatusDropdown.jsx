import React from 'react';

const StatusDropdown = ({ currentStatus, allowedTransitions, onStatusChange, disabled }) => {
    // If no transitions or disabled, just show the current status text/badge
    const isInteractive = !disabled && allowedTransitions && allowedTransitions.length > 0;

    if (!isInteractive) {
        return (
            <span className={`status-badge status-${currentStatus}`}>
                {currentStatus.replace('_', ' ')}
            </span>
        );
    }

    return (
        <div className="status-dropdown-container">
            <select
                className={`status-select status-${currentStatus}`}
                value={currentStatus}
                onChange={(e) => onStatusChange(e.target.value)}
                disabled={disabled}
            >
                <option value={currentStatus} disabled>
                    {currentStatus.replace('_', ' ')}
                </option>
                {allowedTransitions.map((status) => (
                    <option key={status} value={status}>
                        Move to {status.replace('_', ' ')}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default StatusDropdown;

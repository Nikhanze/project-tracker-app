import React from 'react';

const StatusDropdown = ({ currentStatus, allowedTransitions, onStatusChange, disabled }) => {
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
                {allowedTransitions && allowedTransitions.map((status) => (
                    status !== currentStatus && (
                        <option key={status} value={status}>
                            Move to {status.replace('_', ' ')}
                        </option>
                    )
                ))}
            </select>
        </div>
    );
};

export default StatusDropdown;

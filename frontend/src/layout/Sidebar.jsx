import React from 'react';

const Sidebar = ({ currentFilter, onFilterChange, isOpen, onClose }) => {
    const filters = [
        { label: 'All Projects', value: 'all' },
        { label: 'In Progress', value: 'in_progress' },
        { label: 'On Hold', value: 'on_hold' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
    ];

    const handleFilterClick = (value) => {
        onFilterChange(value);
        // On mobile, we might want to close sidebar after selection
        if (onClose) onClose();
    };

    return (
        <aside className={`app-sidebar ${isOpen ? 'open' : ''}`}>
            <nav className="sidebar-nav">
                <ul>
                    {filters.map((filter) => (
                        <li key={filter.value}>
                            <button
                                className={`nav-item ${currentFilter === filter.value ? 'active' : ''}`}
                                onClick={() => handleFilterClick(filter.value)}
                            >
                                {filter.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;

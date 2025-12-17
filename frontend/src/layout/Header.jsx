import React from 'react';

const Header = ({ onMenuClick }) => {
    return (
        <header className="app-header">
            <div className="header-title">
                <button
                    className="menu-toggle"
                    onClick={onMenuClick}
                    aria-label="Toggle Navigation"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>
                Project Tracker
            </div>
            {/* Functionality for search or profile can be added here later */}
            <div className="header-actions">
                {/* Placeholder */}
            </div>
        </header>
    );
};

export default Header;

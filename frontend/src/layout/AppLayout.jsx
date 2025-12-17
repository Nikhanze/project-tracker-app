import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const AppLayout = ({ children, currentFilter, onFilterChange }) => {
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    // Toggle for mobile
    const toggleSidebar = () => {
        setSidebarOpen(!isSidebarOpen);
    };

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    return (
        <div className="app-container">
            <Header onMenuClick={toggleSidebar} />

            <Sidebar
                currentFilter={currentFilter}
                onFilterChange={onFilterChange}
                isOpen={isSidebarOpen}
                onClose={closeSidebar}
            />

            <div
                className={`sidebar-overlay ${isSidebarOpen ? 'active' : ''}`}
                onClick={closeSidebar}
            />

            <main className="main-content">
                {children}
            </main>
        </div>
    );
};

export default AppLayout;

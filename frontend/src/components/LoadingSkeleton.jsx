import React from 'react';

const LoadingSkeleton = () => {
    return (
        <div className="skeleton-grid">
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="skeleton-card">
                    <div className="skeleton-header">
                        <div className="skeleton-line title"></div>
                        <div className="skeleton-line subtitle"></div>
                    </div>
                    <div className="skeleton-body">
                        <div className="skeleton-line text"></div>
                        <div className="skeleton-line text"></div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default LoadingSkeleton;

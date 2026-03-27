import React from 'react';

const ToolCard = ({ children }) => {
    return (
        <div className="card p-6 md:p-8 space-y-4">
            {children}
        </div>
    );
};

export default ToolCard;

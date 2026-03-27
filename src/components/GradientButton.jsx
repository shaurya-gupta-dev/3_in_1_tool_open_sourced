import React from 'react';

const ActionButton = ({ onClick, children, disabled, className }) => {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`btn-primary ${className || ''}`}
        >
            {children}
        </button>
    );
};

export default ActionButton;

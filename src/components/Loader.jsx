import React from 'react';

const Loader = () => {
    return (
        <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            Generating…
        </span>
    );
};

export default Loader;

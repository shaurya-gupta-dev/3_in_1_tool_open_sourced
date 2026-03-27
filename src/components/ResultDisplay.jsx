import React, { useState } from 'react';

const ResultDisplay = ({ content }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!content) return null;

    return (
        <div className="mt-6">
            <div className="flex justify-between items-center mb-3">
                <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                    Result
                </p>
                <button
                    onClick={handleCopy}
                    className="text-xs font-medium px-3 py-1 rounded-md border transition-colors"
                    style={{
                        color: copied ? 'var(--accent)' : 'var(--text-muted)',
                        borderColor: copied ? 'var(--accent)' : 'var(--border)',
                        backgroundColor: 'var(--surface)',
                    }}
                >
                    {copied ? '✓ Copied' : 'Copy'}
                </button>
            </div>
            <div
                className="card p-4 font-mono text-sm whitespace-pre-wrap max-h-80 overflow-y-auto leading-relaxed"
                style={{ color: 'var(--text)' }}
            >
                {content}
            </div>
        </div>
    );
};

export default ResultDisplay;

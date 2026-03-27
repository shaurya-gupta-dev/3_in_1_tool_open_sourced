import React, { useState, useEffect } from 'react';
import ToolCard from './components/ToolCard';
import InputGroup from './components/InputGroup';
import ActionButton from './components/GradientButton';
import Loader from './components/Loader';
import ResultDisplay from './components/ResultDisplay';

/* ── Icons ─────────────────────────────────────────────────── */
const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
);

/* ── Tab config ─────────────────────────────────────────────── */
const TABS = [
    { id: 'caption', label: 'Caption Generator' },
    { id: 'hashtags', label: 'Hashtag Generator' },
    { id: 'script', label: 'Script Rewriter' },
];

/* ── App ────────────────────────────────────────────────────── */
function App() {
    const [activeTab, setActiveTab] = useState('caption');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    const [darkMode, setDarkMode] = useState(() =>
        localStorage.getItem('theme') === 'dark'
    );

    const [captionForm, setCaptionForm] = useState({ niche: '', vibe: '', product: '', other: '' });
    const [hashtagForm, setHashtagForm] = useState({ niche: '', product: '', keywords: '' });
    const [scriptForm, setScriptForm] = useState({ platform: '', vibe: '', script: '' });

    /* Sync dark mode to <html> class */
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    /* API call */
    const handleApiCall = async (endpoint, data) => {
        setLoading(true);
        setError('');
        setResult('');

        try {
            const response = await fetch(`/api/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!response.ok) throw new Error('Failed to generate. Please try again.');
            const jsonData = await response.json();
            setResult(jsonData.result);
        } catch (err) {
            setError(err.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    /* Tab content */
    const renderContent = () => {
        switch (activeTab) {
            case 'caption':
                return (
                    <ToolCard>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputGroup
                                label="Niche"
                                placeholder="e.g. Fitness, Tech, Travel"
                                value={captionForm.niche}
                                onChange={(v) => setCaptionForm({ ...captionForm, niche: v })}
                            />
                            <InputGroup
                                label="Vibe"
                                placeholder="e.g. Funny, Inspirational"
                                value={captionForm.vibe}
                                onChange={(v) => setCaptionForm({ ...captionForm, vibe: v })}
                            />
                        </div>
                        <InputGroup
                            label="Product / Topic"
                            placeholder="e.g. Protein Powder, Smartwatch"
                            value={captionForm.product}
                            onChange={(v) => setCaptionForm({ ...captionForm, product: v })}
                        />
                        <InputGroup
                            label="Extra Details"
                            placeholder="Any specific details (optional)"
                            value={captionForm.other}
                            onChange={(v) => setCaptionForm({ ...captionForm, other: v })}
                        />
                        <ActionButton
                            onClick={() => handleApiCall('caption', captionForm)}
                            disabled={loading || !captionForm.niche || !captionForm.product}
                        >
                            {loading ? <Loader /> : 'Generate Captions'}
                        </ActionButton>
                    </ToolCard>
                );

            case 'hashtags':
                return (
                    <ToolCard>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputGroup
                                label="Niche"
                                placeholder="e.g. Travel, Food, Lifestyle"
                                value={hashtagForm.niche}
                                onChange={(v) => setHashtagForm({ ...hashtagForm, niche: v })}
                            />
                            <InputGroup
                                label="Product / Topic"
                                placeholder="e.g. Paris Trip, Vegan Burger"
                                value={hashtagForm.product}
                                onChange={(v) => setHashtagForm({ ...hashtagForm, product: v })}
                            />
                        </div>
                        <InputGroup
                            label="Keywords"
                            placeholder="e.g. summer, viral, trending (optional)"
                            value={hashtagForm.keywords}
                            onChange={(v) => setHashtagForm({ ...hashtagForm, keywords: v })}
                        />
                        <ActionButton
                            onClick={() => handleApiCall('hashtags', hashtagForm)}
                            disabled={loading || !hashtagForm.niche || !hashtagForm.product}
                        >
                            {loading ? <Loader /> : 'Generate Hashtags'}
                        </ActionButton>
                    </ToolCard>
                );

            case 'script':
                return (
                    <ToolCard>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputGroup
                                label="Platform"
                                placeholder="e.g. YouTube, TikTok, Instagram"
                                value={scriptForm.platform}
                                onChange={(v) => setScriptForm({ ...scriptForm, platform: v })}
                            />
                            <InputGroup
                                label="Tone"
                                placeholder="e.g. Exciting, Educational, Casual"
                                value={scriptForm.vibe}
                                onChange={(v) => setScriptForm({ ...scriptForm, vibe: v })}
                            />
                        </div>
                        <InputGroup
                            label="Original Script"
                            type="textarea"
                            rows={6}
                            placeholder="Paste your script here..."
                            value={scriptForm.script}
                            onChange={(v) => setScriptForm({ ...scriptForm, script: v })}
                        />
                        <ActionButton
                            onClick={() => handleApiCall('script', scriptForm)}
                            disabled={loading || !scriptForm.script}
                        >
                            {loading ? <Loader /> : 'Rewrite Script'}
                        </ActionButton>
                    </ToolCard>
                );

            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen transition-colors duration-200">

            {/* ── Header ─────────────────────────────────────── */}
            <header
                className="sticky top-0 z-10 border-b"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
                <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-bold tracking-tight" style={{ color: 'var(--text)' }}>
                            Creator
                        </span>
                        <span
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-white"
                            style={{ backgroundColor: 'var(--accent)' }}
                        >
                            3-in-1
                        </span>
                    </div>

                    <button
                        id="theme-toggle"
                        onClick={() => setDarkMode(!darkMode)}
                        className="p-2 rounded-lg transition-colors"
                        style={{ color: 'var(--text-muted)' }}
                        aria-label="Toggle theme"
                        title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        {darkMode ? <SunIcon /> : <MoonIcon />}
                    </button>
                </div>
            </header>

            {/* ── Main ───────────────────────────────────────── */}
            <main className="max-w-3xl mx-auto px-6 py-12">

                {/* Hero text */}
                <div className="mb-10">
                    <h1 className="text-2xl font-bold mb-1.5" style={{ color: 'var(--text)' }}>
                        3-in-1 Creator Tool
                    </h1>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                        Generate captions, hashtags, and rewrite scripts — all in one place.
                    </p>
                </div>

                {/* Tabs */}
                <div
                    className="flex gap-6 mb-8 border-b overflow-x-auto"
                    style={{ borderColor: 'var(--border)' }}
                >
                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            id={`tab-${tab.id}`}
                            onClick={() => {
                                setActiveTab(tab.id);
                                setResult('');
                                setError('');
                            }}
                            className="pb-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                            style={{
                                color: activeTab === tab.id ? 'var(--accent)' : 'var(--text-muted)',
                                borderBottom: activeTab === tab.id
                                    ? '2px solid var(--accent)'
                                    : '2px solid transparent',
                                marginBottom: '-1px',
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tool form */}
                {renderContent()}

                {/* Error */}
                {error && (
                    <div
                        className="mt-5 p-4 rounded-lg text-sm"
                        style={{
                            backgroundColor: 'var(--error-bg)',
                            border: '1px solid var(--error-border)',
                            color: 'var(--error-text)',
                        }}
                    >
                        {error}
                    </div>
                )}

                {/* Result */}
                <ResultDisplay content={result} />

            </main>

            {/* ── Footer ─────────────────────────────────────── */}
            <footer className="max-w-3xl mx-auto px-6 py-8 mt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Powered by DeepSeek v3 via HuggingFace
                </p>
            </footer>

        </div>
    );
}

export default App;

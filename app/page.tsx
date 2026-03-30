'use client';

import { useState } from 'react';

const ACCENT_H = 210;
const ACCENT_CSS = `hsl(${ACCENT_H}, 70%, 55%)`;
const ACCENT_CSS_LIGHT = `hsl(${ACCENT_H}, 70%, 75%)`;
const ACCENT_CSS_BG = `hsl(${ACCENT_H}, 70%, 12%)`;

export default function GratitudePage() {
  const [mentalState, setMentalState] = useState('');
  const [routine, setRoutine] = useState('');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mentalState, routine }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ backgroundColor: ACCENT_CSS_BG, border: `1px solid ${ACCENT_CSS}` }}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke={ACCENT_CSS}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-2">
            <span style={{ color: ACCENT_CSS }}>AI</span> Gratitude Practice Builder
          </h1>
          <p className="text-gray-400 text-base">
            Daily gratitude tracker — build a structured gratitude practice with journal prompts and streak tracking.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Current mental state
            </label>
            <textarea
              value={mentalState}
              onChange={(e) => setMentalState(e.target.value)}
              placeholder="e.g. feeling down, anxious, neutral, hopeful, going through a hard time..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none resize-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Current routine{' '}
              <span className="text-gray-500 font-normal">(do you have any existing practices?)</span>
            </label>
            <textarea
              value={routine}
              onChange={(e) => setRoutine(e.target.value)}
              placeholder="e.g. I journal occasionally, I meditate, no current practice..."
              rows={2}
              className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{ backgroundColor: loading ? ACCENT_CSS_BG : ACCENT_CSS }}
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Building your gratitude practice...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Generate My Gratitude Practice
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-900/30 border border-red-700 text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="rounded-xl border overflow-hidden" style={{ borderColor: ACCENT_CSS_BG, backgroundColor: `${ACCENT_CSS_BG}80` }}>
            <div className="px-5 py-3 border-b flex items-center gap-2" style={{ borderColor: `${ACCENT_CSS}30` }}>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ACCENT_CSS }} />
              <span className="text-sm font-medium" style={{ color: ACCENT_CSS_LIGHT }}>Your Gratitude Practice Plan</span>
            </div>
            <div className="p-6 prose prose-invert prose-sm max-w-none whitespace-pre-wrap text-gray-200">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

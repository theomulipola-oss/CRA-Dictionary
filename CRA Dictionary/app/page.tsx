'use client';

import { useState, useMemo } from 'react';
import termsData from '@/data/terms.json';
import TermCard from '@/components/TermCard';
import type { Term, Level } from '@/types';

const terms = termsData as Term[];

const LEVELS: Array<{ value: Level | 'all'; label: string }> = [
  { value: 'all', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

const LEVEL_ACTIVE: Record<string, string> = {
  all: 'bg-gray-900 text-white',
  beginner: 'bg-emerald-500 text-white',
  intermediate: 'bg-amber-500 text-white',
  advanced: 'bg-rose-500 text-white',
};

export default function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState<Level | 'all'>('all');
  const [mode, setMode] = useState<'plain' | 'technical'>('plain');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(terms.map((t) => t.category))).sort();
    return ['All', ...cats];
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return terms.filter((term) => {
      if (q) {
        const matches =
          term.term.toLowerCase().includes(q) ||
          term.plainEnglish.toLowerCase().includes(q) ||
          term.technical.toLowerCase().includes(q) ||
          term.category.toLowerCase().includes(q);
        if (!matches) return false;
      }
      if (category !== 'All' && term.category !== category) return false;
      if (level !== 'all' && term.level !== level) return false;
      return true;
    });
  }, [search, category, level]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Sticky header ── */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 space-y-3">
          {/* Top row: branding + mode toggle */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-tight">
                Crypto Research Dictionary
              </h1>
              <p className="text-xs text-gray-400 mt-0.5">by Crypto Research Australia</p>
            </div>

            {/* Plain / Technical toggle */}
            <div className="flex items-center bg-gray-100 rounded-full p-1 flex-shrink-0">
              <button
                onClick={() => setMode('plain')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 whitespace-nowrap ${
                  mode === 'plain'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Plain English
              </button>
              <button
                onClick={() => setMode('technical')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 whitespace-nowrap ${
                  mode === 'technical'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Technical
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
              />
            </svg>
            <input
              type="search"
              placeholder="Search terms, definitions…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Clear search"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Level filters */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
            {LEVELS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setLevel(value)}
                className={`flex-shrink-0 text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-all duration-150 ${
                  level === value
                    ? `${LEVEL_ACTIVE[value]} border-transparent`
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Category filters */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`flex-shrink-0 text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all duration-150 ${
                  category === cat
                    ? 'bg-sky-600 text-white border-transparent'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {/* Result count */}
        <p className="text-xs text-gray-400 mb-4">
          {filtered.length === terms.length
            ? `${terms.length} terms`
            : `${filtered.length} of ${terms.length} terms`}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((term) => (
              <TermCard key={term.id} term={term} mode={mode} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-gray-500 font-medium">No terms found</p>
            <p className="text-sm text-gray-400 mt-1">Try a different search or filter</p>
            <button
              onClick={() => {
                setSearch('');
                setCategory('All');
                setLevel('all');
              }}
              className="mt-4 text-sm text-sky-600 hover:text-sky-700 font-medium underline underline-offset-2"
            >
              Clear filters
            </button>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-200 mt-12 py-6 text-center">
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} Crypto Research Australia. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

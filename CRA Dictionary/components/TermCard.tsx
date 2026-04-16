'use client';

import { useState } from 'react';
import type { Term } from '@/types';

const LEVEL_STYLES: Record<string, string> = {
  beginner: 'bg-emerald-100 text-emerald-700',
  intermediate: 'bg-amber-100 text-amber-700',
  advanced: 'bg-rose-100 text-rose-700',
};

const LEVEL_LABELS: Record<string, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

interface TermCardProps {
  term: Term;
  mode: 'plain' | 'technical';
}

export default function TermCard({ term, mode }: TermCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`bg-white rounded-2xl border transition-all duration-200 ${
        expanded
          ? 'border-gray-300 shadow-md'
          : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
      }`}
    >
      {/* Card header — always visible, click to toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left px-5 py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-2xl"
        aria-expanded={expanded}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-gray-900 text-base leading-snug">{term.term}</h3>
            {term.abbr && term.abbr !== term.term && (
              <p className="text-xs text-gray-400 mt-0.5 font-mono">{term.abbr}</p>
            )}
          </div>
          <span
            className={`mt-0.5 flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full transition-colors duration-200 ${
              expanded ? 'bg-sky-100 text-sky-600' : 'bg-gray-100 text-gray-400'
            }`}
            aria-hidden="true"
          >
            <svg
              className={`w-3 h-3 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </div>

        {/* Badges */}
        <div className="flex gap-2 mt-2.5 flex-wrap">
          <span className="inline-flex items-center text-xs px-2.5 py-0.5 rounded-full font-medium bg-sky-50 text-sky-700 border border-sky-100">
            {term.category}
          </span>
          <span
            className={`inline-flex items-center text-xs px-2.5 py-0.5 rounded-full font-medium ${LEVEL_STYLES[term.level]}`}
          >
            {LEVEL_LABELS[term.level]}
          </span>
        </div>
      </button>

      {/* Expandable body */}
      {expanded && (
        <div className="px-5 pb-5">
          <div className="border-t border-gray-100 pt-4">
            {/* Mode label */}
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
              {mode === 'plain' ? 'Plain English' : 'Technical Definition'}
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              {mode === 'plain' ? term.plainEnglish : term.technical}
            </p>

            {/* Analogy */}
            {term.analogy && (
              <div className="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-3.5">
                <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-1.5">
                  Analogy
                </p>
                <p className="text-sm text-amber-900 leading-relaxed">{term.analogy}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

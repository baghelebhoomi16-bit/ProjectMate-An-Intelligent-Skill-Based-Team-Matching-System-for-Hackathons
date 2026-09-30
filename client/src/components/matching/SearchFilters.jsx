import React from 'react';
import { Input } from '../ui/input.js';
import { Button } from '../ui/button.js';
import { Search, RotateCcw, Filter } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../utils/constants.js';

export function SearchFilters({ filters, onChange, onReset }) {
  const update = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-indigo-400" />
          <h3 className="font-semibold text-sm text-white">Manual Search Filters</h3>
        </div>
        {onReset && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-xs text-slate-400 gap-1 h-7 px-2"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Free text search */}
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-400 mb-1">
            Keywords / Name / Headline
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
            <Input
              placeholder="e.g. Frontend, Cybersecurity, Ana..."
              value={filters.q || ''}
              onChange={(e) => update('q', e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Skill Category */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Category</label>
          <select
            value={filters.category || ''}
            onChange={(e) => update('category', e.target.value || undefined)}
            className="h-10 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Categories</option>
            {SKILL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Min Weekly Hours */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">
            Min Hours / Week ({filters.minHours || 0}h)
          </label>
          <input
            type="range"
            min={0}
            max={40}
            step={5}
            value={filters.minHours || 0}
            onChange={(e) => update('minHours', Number(e.target.value) || undefined)}
            className="w-full mt-2 accent-indigo-500"
          />
        </div>
      </div>
    </div>
  );
}

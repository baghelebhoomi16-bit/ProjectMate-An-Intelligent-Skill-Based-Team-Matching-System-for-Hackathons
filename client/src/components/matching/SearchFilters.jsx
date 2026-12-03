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
    <div className="rounded-2xl border border-zinc-800 bg-[#16171b]/90 p-4 sm:p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-rose-400" />
          <h3 className="font-heading font-bold text-base text-white">Manual Search Filters</h3>
        </div>
        {onReset && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-xs text-zinc-400 border border-zinc-700/80 hover:border-rose-400 hover:text-rose-300 gap-1.5 h-8 px-2.5"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Free text search */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-zinc-300 mb-1">
            Keywords / Name / Headline
          </label>
          <div className="relative">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
            <Input
              placeholder="e.g. Frontend, Cybersecurity, Ana..."
              value={filters.q || ''}
              onChange={(e) => update('q', e.target.value)}
              className="pl-9 bg-[#121316] border-zinc-700"
            />
          </div>
        </div>

        {/* Skill Category */}
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1">Category</label>
          <select
            value={filters.category || ''}
            onChange={(e) => update('category', e.target.value || undefined)}
            className="h-10 w-full rounded-lg border border-zinc-700 bg-[#121316] px-3 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all"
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
          <label className="block text-xs font-semibold text-zinc-300 mb-1">
            Min Hours / Week ({filters.minHours || 0}h)
          </label>
          <input
            type="range"
            min={0}
            max={40}
            step={5}
            value={filters.minHours || 0}
            onChange={(e) => update('minHours', Number(e.target.value) || undefined)}
            className="w-full mt-2 accent-rose-500 bg-zinc-800 h-2 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

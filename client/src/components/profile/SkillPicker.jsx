import React, { useState, useMemo } from 'react';
import { Slider } from '../ui/slider.js';
import { Button } from '../ui/button.js';
import { Input } from '../ui/input.js';
import { Badge } from '../ui/badge.js';
import { Search, Plus, Trash2 } from 'lucide-react';

export function SkillPicker({ availableSkills = [], selectedSkills = [], onChange }) {
  const [searchTerm, setSearchTerm] = useState('');

  const selectedMap = useMemo(() => {
    return new Map(selectedSkills.map((s) => [s.skillId, s]));
  }, [selectedSkills]);

  const filteredSkills = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase();
    return availableSkills
      .filter((s) => !selectedMap.has(s.id) && s.name.toLowerCase().includes(term))
      .slice(0, 8);
  }, [availableSkills, selectedMap, searchTerm]);

  const addSkill = (skill) => {
    onChange([
      ...selectedSkills,
      { skillId: skill.id, name: skill.name, category: skill.category, proficiency: 3 },
    ]);
    setSearchTerm('');
  };

  const removeSkill = (skillId) => {
    onChange(selectedSkills.filter((s) => s.skillId !== skillId));
  };

  const updateProficiency = (skillId, proficiency) => {
    onChange(
      selectedSkills.map((s) => (s.skillId === skillId ? { ...s, proficiency } : s)),
    );
  };

  const getSkillMeta = (skillId) => {
    return availableSkills.find((s) => s.id === skillId);
  };

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
        <Input
          placeholder="Search and add skills (e.g. React, Figma, Machine Learning)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9 bg-slate-900 border-slate-800"
        />

        {/* Dropdown Results */}
        {filteredSkills.length > 0 && (
          <div className="absolute z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border border-slate-700 bg-slate-900 shadow-2xl p-1">
            {filteredSkills.map((skill) => (
              <button
                key={skill.id}
                type="button"
                onClick={() => addSkill(skill)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-indigo-600/20 hover:text-white transition-colors"
              >
                <span className="font-medium">{skill.name}</span>
                <Badge variant="outline" className="text-[10px]">
                  {skill.category}
                </Badge>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Selected Skills List */}
      <div className="space-y-2.5">
        {selectedSkills.length === 0 ? (
          <p className="text-sm text-slate-500 italic py-2">
            No skills selected yet. Add your competencies above to help the matching engine.
          </p>
        ) : (
          selectedSkills.map((item) => {
            const meta = getSkillMeta(item.skillId);
            const name = item.name || meta?.name || 'Skill';
            const category = item.category || meta?.category || 'OTHER';

            return (
              <div
                key={item.skillId}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-3"
              >
                <div className="flex items-center gap-2 min-w-[160px]">
                  <span className="font-semibold text-sm text-white">{name}</span>
                  <Badge variant="secondary" className="text-[10px]">
                    {category}
                  </Badge>
                </div>

                <div className="flex flex-1 items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>Proficiency</span>
                      <span className="font-bold text-indigo-400">Level {item.proficiency} / 5</span>
                    </div>
                    <Slider
                      min={1}
                      max={5}
                      step={1}
                      value={[item.proficiency]}
                      onValueChange={([val]) => updateProficiency(item.skillId, val)}
                    />
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSkill(item.skillId)}
                    className="text-slate-400 hover:text-rose-400 p-1"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

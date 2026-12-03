import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card.js';
import { Button } from '../ui/button.js';
import { Input } from '../ui/input.js';
import { Slider } from '../ui/slider.js';
import { InterestTags } from '../profile/InterestTags.jsx';
import { Plus, Trash2, Rocket, Loader2 } from 'lucide-react';

export function ProjectForm({ availableSkills = [], availableInterests = [], onSubmit, isSubmitting, initialData = {} }) {
  const [title, setTitle] = useState(initialData.title || '');
  const [description, setDescription] = useState(initialData.description || '');
  const [eventName, setEventName] = useState(initialData.eventName || '');
  const [maxTeamSize, setMaxTeamSize] = useState(initialData.maxTeamSize || 4);
  const [requiredHours, setRequiredHours] = useState(initialData.requiredHours || 12);
  const [targetExperience, setTargetExperience] = useState(initialData.targetExperience || 3);
  const [domainIds, setDomainIds] = useState(initialData.domainIds || []);

  const [requiredSkills, setRequiredSkills] = useState(
    initialData.requiredSkills || [
      { skillId: availableSkills[0]?.id || '', minProficiency: 3, weight: 1.0 },
    ],
  );

  const addSkillRow = () => {
    const unused = availableSkills.find(
      (s) => !requiredSkills.some((r) => r.skillId === s.id),
    );
    if (unused) {
      setRequiredSkills([
        ...requiredSkills,
        { skillId: unused.id, minProficiency: 3, weight: 1.0 },
      ]);
    }
  };

  const removeSkillRow = (index) => {
    if (requiredSkills.length <= 1) return;
    setRequiredSkills(requiredSkills.filter((_, i) => i !== index));
  };

  const updateSkillRow = (index, field, value) => {
    setRequiredSkills(
      requiredSkills.map((r, i) => (i === index ? { ...r, [field]: value } : r)),
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title,
      description,
      eventName: eventName || null,
      maxTeamSize,
      requiredHours,
      targetExperience,
      domainIds,
      requiredSkills: requiredSkills.filter((r) => r.skillId),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Project Overview</CardTitle>
          <CardDescription>
            Describe your hackathon idea, objectives, and target event.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">
              Project Title *
            </label>
            <Input
              placeholder="e.g. AI-Powered Healthcare Diagnostic Portal"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              minLength={3}
              maxLength={120}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">
              Hackathon / Event Name
            </label>
            <Input
              placeholder="e.g. PennApps 2026, HackMIT, Global AI Hackathon"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              maxLength={120}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">
              Detailed Description *
            </label>
            <textarea
              rows={4}
              placeholder="What are you building? What problem does it solve and what is your current progress?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              minLength={10}
              maxLength={4000}
              className="w-full rounded-lg border border-zinc-700 bg-[#121316] px-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/80 focus:border-rose-500 font-body transition-all"
            />
          </div>
        </CardContent>
      </Card>

      {/* Constraints & Scope */}
      <Card>
        <CardHeader>
          <CardTitle>Team Scope & Expectations</CardTitle>
          <CardDescription>
            Specify team size limits and work requirements.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex justify-between text-xs text-zinc-300 mb-2">
                <span className="font-semibold">Max Team Size</span>
                <span className="text-rose-400 font-bold">{maxTeamSize} members</span>
              </div>
              <Slider
                min={2}
                max={10}
                step={1}
                value={[maxTeamSize]}
                onValueChange={([val]) => setMaxTeamSize(val)}
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-zinc-300 mb-2">
                <span className="font-semibold">Weekly Commitment</span>
                <span className="text-rose-400 font-bold">{requiredHours} hrs/wk</span>
              </div>
              <Slider
                min={5}
                max={40}
                step={1}
                value={[requiredHours]}
                onValueChange={([val]) => setRequiredHours(val)}
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-zinc-300 mb-2">
                <span className="font-semibold">Target Experience Level</span>
                <span className="text-rose-400 font-bold">Level {targetExperience} / 5</span>
              </div>
              <Slider
                min={1}
                max={5}
                step={1}
                value={[targetExperience]}
                onValueChange={([val]) => setTargetExperience(val)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Required Skills Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Required Competencies</CardTitle>
              <CardDescription>
                Define the skills you need teammates to possess, their minimum proficiency, and relative importance weight.
              </CardDescription>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addSkillRow}
              className="gap-1 text-xs"
            >
              <Plus className="h-3.5 w-3.5" /> Add Skill
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {requiredSkills.map((row, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row items-center gap-3 rounded-xl border border-zinc-800 bg-[#141518] p-3.5"
            >
              {/* Skill Dropdown */}
              <div className="flex-1 w-full">
                <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Skill</label>
                <select
                  value={row.skillId}
                  onChange={(e) => updateSkillRow(idx, 'skillId', e.target.value)}
                  className="w-full h-9 rounded-lg border border-zinc-700 bg-[#121316] px-2.5 text-xs text-zinc-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                  {availableSkills.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* Min Proficiency */}
              <div className="w-full sm:w-36">
                <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                  Min Proficiency: {row.minProficiency}/5
                </label>
                <Slider
                  min={1}
                  max={5}
                  step={1}
                  value={[row.minProficiency]}
                  onValueChange={([val]) => updateSkillRow(idx, 'minProficiency', val)}
                />
              </div>

              {/* Importance Weight */}
              <div className="w-full sm:w-32">
                <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Importance</label>
                <select
                  value={row.weight}
                  onChange={(e) => updateSkillRow(idx, 'weight', parseFloat(e.target.value))}
                  className="w-full h-9 rounded-lg border border-zinc-700 bg-[#121316] px-2 text-xs text-zinc-200"
                >
                  <option value={0.5}>Low (0.5x)</option>
                  <option value={1.0}>Normal (1.0x)</option>
                  <option value={1.5}>High (1.5x)</option>
                  <option value={2.0}>Critical (2.0x)</option>
                </select>
              </div>

              {/* Delete Button */}
              {requiredSkills.length > 1 && (
                <div className="sm:pt-5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSkillRow(idx)}
                    className="h-8 w-8 p-0 border border-zinc-800 text-zinc-400 hover:border-red-500 hover:text-red-400"
                    title="Remove skill row"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Domains */}
      <Card>
        <CardHeader>
          <CardTitle>Project Domains</CardTitle>
          <CardDescription>Tags matching project focus areas.</CardDescription>
        </CardHeader>
        <CardContent>
          <InterestTags
            availableInterests={availableInterests}
            selectedIds={domainIds}
            onChange={setDomainIds}
            max={5}
          />
        </CardContent>
      </Card>

      <div className="flex justify-end pt-4">
        <Button type="submit" size="lg" variant="default" disabled={isSubmitting} className="gap-2 min-w-[180px] w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Creating Project...</span>
            </>
          ) : (
            <>
              <Rocket className="h-4 w-4" />
              <span>Publish Project</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

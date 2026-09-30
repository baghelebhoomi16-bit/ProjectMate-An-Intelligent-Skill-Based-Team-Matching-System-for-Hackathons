import React, { useState } from 'react';
import { Button } from '../ui/button.js';
import { Input } from '../ui/input.js';
import { Slider } from '../ui/slider.js';
import { SkillPicker } from './SkillPicker.jsx';
import { AvailabilityGrid } from './AvailabilityGrid.jsx';
import { InterestTags } from './InterestTags.jsx';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card.js';
import { Save, Check, Loader2, User, Clock, Award, Calendar, Sparkles } from 'lucide-react';
import { EXPERIENCE_LEVELS } from '../../utils/constants.js';

export function ProfileForm({ initialData = {}, availableSkills = [], availableInterests = [], onSave, isSaving }) {
  const profile = initialData.profile || {};

  const [headline, setHeadline] = useState(profile.headline || '');
  const [bio, setBio] = useState(profile.bio || '');
  const [university, setUniversity] = useState(profile.university || '');
  const [preferredRole, setPreferredRole] = useState(profile.preferredRole || '');
  const [experienceLevel, setExperienceLevel] = useState(profile.experienceLevel || 3);
  const [weeklyHours, setWeeklyHours] = useState(profile.weeklyHours || 15);
  const [availabilityMask, setAvailabilityMask] = useState(profile.availabilityMask || 0);
  const [openToInvites, setOpenToInvites] = useState(
    profile.openToInvites !== undefined ? profile.openToInvites : true,
  );
  const [skills, setSkills] = useState(
    (initialData.skills || []).map((s) => ({
      skillId: s.skillId,
      name: s.name,
      category: s.category,
      proficiency: s.proficiency,
    })),
  );
  const [interestIds, setInterestIds] = useState(
    (initialData.interests || []).map((i) => i.interestId),
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      headline,
      bio,
      university,
      preferredRole,
      experienceLevel,
      weeklyHours,
      availabilityMask,
      openToInvites,
      skills: skills.map((s) => ({ skillId: s.skillId, proficiency: s.proficiency })),
      interestIds,
    });
  };

  const expLabel = EXPERIENCE_LEVELS.find((l) => l.value === experienceLevel)?.label || `Level ${experienceLevel}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Profile Details */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-indigo-400" />
            <CardTitle>Basic Information</CardTitle>
          </div>
          <CardDescription>Tell other builders who you are and what role you love playing.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Headline</label>
              <Input
                placeholder="e.g. Full-Stack Engineer & AI Researcher"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                maxLength={120}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Role</label>
              <Input
                placeholder="e.g. Frontend Developer, UI/UX Designer"
                value={preferredRole}
                onChange={(e) => setPreferredRole(e.target.value)}
                maxLength={60}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">University / Organization</label>
              <Input
                placeholder="e.g. Stanford University, Georgia Tech"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                maxLength={120}
              />
            </div>
            <div className="flex items-center pt-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={openToInvites}
                  onChange={(e) => setOpenToInvites(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm font-medium text-slate-200">
                  Open to Team Invitations (Discoverable in recommendations)
                </span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Bio</label>
            <textarea
              rows={3}
              placeholder="A brief bio about your past projects, passions, and hackathon goals..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={1000}
              className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
            />
          </div>
        </CardContent>
      </Card>

      {/* Experience & Weekly Capacity */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-indigo-400" />
            <CardTitle>Experience & Commitment</CardTitle>
          </div>
          <CardDescription>
            Helps teams match with members who have comparable time commitments and background.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold text-slate-300">Experience Level</span>
              <span className="text-xs font-bold text-indigo-400">{expLabel}</span>
            </div>
            <Slider
              min={1}
              max={5}
              step={1}
              value={[experienceLevel]}
              onValueChange={([val]) => setExperienceLevel(val)}
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold text-slate-300">Weekly Hours Available</span>
              <span className="text-xs font-bold text-indigo-400">{weeklyHours} hours/week</span>
            </div>
            <Slider
              min={0}
              max={60}
              step={1}
              value={[weeklyHours]}
              onValueChange={([val]) => setWeeklyHours(val)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-indigo-400" />
            <CardTitle>Skills & Proficiencies</CardTitle>
          </div>
          <CardDescription>
            Select from the curated taxonomy. Rate your level accurately from 1 (Novice) to 5 (Expert).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SkillPicker
            availableSkills={availableSkills}
            selectedSkills={skills}
            onChange={setSkills}
          />
        </CardContent>
      </Card>

      {/* Interests */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-400" />
            <CardTitle>Domain Interests</CardTitle>
          </div>
          <CardDescription>
            Pick domains you are excited to build in (e.g. Healthcare, AI, FinTech).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <InterestTags
            availableInterests={availableInterests}
            selectedIds={interestIds}
            onChange={setInterestIds}
            max={10}
          />
        </CardContent>
      </Card>

      {/* Availability Grid */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-indigo-400" />
            <CardTitle>Weekly Schedule Availability</CardTitle>
          </div>
          <CardDescription>
            Paint your regular weekly free time blocks to find teammates with overlapping work hours.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AvailabilityGrid
            mask={availabilityMask}
            onChange={setAvailabilityMask}
          />
        </CardContent>
      </Card>

      <div className="flex justify-end pt-4">
        <Button type="submit" size="lg" disabled={isSaving} className="min-w-[160px] gap-2">
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              <span>Save Profile</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

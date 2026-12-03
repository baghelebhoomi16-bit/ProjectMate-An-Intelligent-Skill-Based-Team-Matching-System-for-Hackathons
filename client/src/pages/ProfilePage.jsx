import React, { useState, useEffect } from 'react';
import { profileService } from '../services/profileService.js';
import { ProfileForm } from '../components/profile/ProfileForm.jsx';
import { User, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export function ProfilePage() {
  const [profileData, setProfileData] = useState(null);
  const [skills, setSkills] = useState([]);
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let mounted = true;

    async function loadData() {
      try {
        setLoading(true);
        const [profileRes, skillsRes, interestsRes] = await Promise.all([
          profileService.getProfile(),
          profileService.listSkills(),
          profileService.listInterests(),
        ]);

        if (mounted) {
          setProfileData(profileRes);
          setSkills(skillsRes || []);
          setInterests(interestsRes || []);
        }
      } catch (err) {
        if (mounted) {
          setErrorMessage(err.response?.data?.error?.message || 'Failed to load profile data');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadData();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSave = async (updatedData) => {
    try {
      setSaving(true);
      setSuccessMessage('');
      setErrorMessage('');
      const updated = await profileService.updateProfile(updatedData);
      setProfileData(updated);
      setSuccessMessage('Profile saved successfully! Your changes will now reflect in match recommendations.');
      setTimeout(() => setSuccessMessage(''), 5000);
    } catch (err) {
      setErrorMessage(
        err.response?.data?.error?.message || 'Failed to save profile. Please check required fields.',
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <Loader2 className="h-10 w-10 animate-spin text-rose-500" />
        <p className="text-zinc-400 font-medium font-body">Loading your profile & skills taxonomy...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-950/40 text-rose-400 border border-rose-500/30">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-heading text-2xl sm:text-3xl font-black text-white tracking-tight">Your Member Profile</h1>
              <p className="text-sm text-zinc-400 mt-0.5 font-body">
                Keep your skills, weekly availability, and hackathon domains up-to-date for accurate matching.
              </p>
            </div>
          </div>
        </div>
      </div>

      {successMessage && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-emerald-300 text-sm">
          <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-emerald-400" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-950/30 border border-red-500/40 text-red-300 text-sm">
          <AlertCircle className="h-5 w-5 flex-shrink-0 text-red-400" />
          <span>{errorMessage}</span>
        </div>
      )}

      <ProfileForm
        initialData={profileData}
        availableSkills={skills}
        availableInterests={interests}
        onSave={handleSave}
        isSaving={saving}
      />
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectService } from '../services/projectService.js';
import { profileService } from '../services/profileService.js';
import { ProjectForm } from '../components/team/ProjectForm.jsx';
import { Rocket, AlertCircle, Loader2 } from 'lucide-react';

export function ProjectCreatePage() {
  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    async function loadTaxonomy() {
      try {
        setLoading(true);
        const [skillsRes, interestsRes] = await Promise.all([
          profileService.listSkills(),
          profileService.listInterests(),
        ]);
        if (mounted) {
          setSkills(skillsRes || []);
          setInterests(interestsRes || []);
        }
      } catch (err) {
        if (mounted) {
          setError('Failed to load required skill & interest taxonomies.');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadTaxonomy();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (projectData) => {
    try {
      setSubmitting(true);
      setError('');
      const created = await projectService.create(projectData);
      navigate(`/projects/${created.id}`);
    } catch (err) {
      setError(
        err.response?.data?.error?.message ||
          'Failed to create project. Please verify all required fields and team limits.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <Loader2 className="h-10 w-10 animate-spin text-rose-500" />
        <p className="text-zinc-400 font-medium font-body">Preparing project initialization workspace...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="border-b border-zinc-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-rose-950/40 text-rose-400 border border-rose-500/30">
            <Rocket className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-black text-white tracking-tight">Create a New Project</h1>
            <p className="text-sm text-zinc-400 mt-1 font-body">
              Specify your project goals and required skill proficiencies. Our matching engine will analyze your team gaps in real time.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-950/30 border border-red-500/40 text-red-300 text-sm">
          <AlertCircle className="h-5 w-5 flex-shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      <ProjectForm
        availableSkills={skills}
        availableInterests={interests}
        onSubmit={handleSubmit}
        isSubmitting={submitting}
      />
    </div>
  );
}

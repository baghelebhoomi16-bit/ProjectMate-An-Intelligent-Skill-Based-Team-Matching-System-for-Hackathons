export const VITE_API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1';
export const VITE_SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000';

export const EXPERIENCE_LEVELS = [
  { value: 1, label: 'Beginner (0-1 yrs)', short: 'Beginner' },
  { value: 2, label: 'Learner (1-2 yrs)', short: 'Learner' },
  { value: 3, label: 'Intermediate (2-3 yrs)', short: 'Intermediate' },
  { value: 4, label: 'Advanced (3-5 yrs)', short: 'Advanced' },
  { value: 5, label: 'Expert (5+ yrs)', short: 'Expert' },
];

export const SKILL_CATEGORIES = [
  'FRONTEND',
  'BACKEND',
  'MOBILE',
  'AI_ML',
  'DATA_DB',
  'UI_UX',
  'DEVOPS',
  'SECURITY',
  'EMBEDDED_IOT',
  'PRODUCT',
  'PRESENTATION',
];

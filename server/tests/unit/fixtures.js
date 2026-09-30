export const skill = (skillId, category, proficiency) => ({ skillId, category, proficiency });
export const req = (skillId, name, category, minProficiency = 3, weight = 1) => ({
  skillId,
  name,
  category,
  minProficiency,
  weight,
});

export const requiredSkills = [
  req('react', 'React', 'FRONTEND'),
  req('node', 'Node.js', 'BACKEND'),
  req('python-ml', 'Machine Learning', 'AI_ML'),
  req('figma', 'Figma', 'UI_UX'),
];

// Team of two coders, no designer, no ML
export const leader = {
  id: 'u-leader',
  experienceLevel: 3,
  weeklyHours: 15,
  availabilityMask: 0b111111111111111111111,
  skills: [skill('react', 'FRONTEND', 4), skill('node', 'BACKEND', 4)],
};

export const coder2 = {
  id: 'u-coder2',
  experienceLevel: 3,
  weeklyHours: 15,
  availabilityMask: 0b111111111111111111111,
  skills: [skill('react', 'FRONTEND', 3), skill('node', 'BACKEND', 3)],
};

export const team = [leader, coder2];

export const project = {
  requiredSkills,
  domainIds: ['health', 'ai'],
  requiredHours: 10,
  targetExperience: 3,
};

export const designer = {
  id: 'c-designer',
  openToInvites: true,
  experienceLevel: 3,
  weeklyHours: 12,
  availabilityMask: 0b111111111111111111111,
  interestIds: ['health', 'ai'],
  skills: [skill('figma', 'UI_UX', 4)],
};

export const mlEngineer = {
  id: 'c-ml',
  openToInvites: true,
  experienceLevel: 4,
  weeklyHours: 10,
  availabilityMask: 0b111111111111111111111,
  interestIds: ['ai'],
  skills: [skill('python-ml', 'AI_ML', 4)],
};

export const anotherCoder = {
  id: 'c-coder',
  openToInvites: true,
  experienceLevel: 3,
  weeklyHours: 15,
  availabilityMask: 0b111111111111111111111,
  interestIds: ['health', 'ai'],
  skills: [skill('react', 'FRONTEND', 5), skill('node', 'BACKEND', 5)],
};

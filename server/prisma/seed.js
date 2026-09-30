import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const prisma = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to seed database in production environment!');
  }

  console.log('Seeding taxonomy...');

  const skillsData = JSON.parse(
    fs.readFileSync(path.resolve(__dirname, './skills.seed.json'), 'utf-8'),
  );
  const interestsData = JSON.parse(
    fs.readFileSync(path.resolve(__dirname, './interests.seed.json'), 'utf-8'),
  );

  const skillMap = new Map();
  for (const s of skillsData) {
    const record = await prisma.skill.upsert({
      where: { name: s.name },
      update: { category: s.category },
      create: { name: s.name, category: s.category },
    });
    skillMap.set(s.name, record.id);
  }

  const interestMap = new Map();
  for (const name of interestsData) {
    const record = await prisma.interest.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    interestMap.set(name, record.id);
  }

  console.log(`Seeded ${skillMap.size} skills and ${interestMap.size} interests.`);

  const passwordHash = await bcrypt.hash('Password123!', 10);

  // 1. Ana (Project Leader)
  const ana = await prisma.user.upsert({
    where: { email: 'ana.leader@example.com' },
    update: {},
    create: {
      email: 'ana.leader@example.com',
      passwordHash,
      name: 'Ana Leader',
      profile: {
        create: {
          headline: 'Full-Stack Developer & Hackathon Enthusiast',
          bio: 'CS Senior specializing in scalable web systems. Passionate about building impactful healthcare solutions.',
          university: 'State University of Tech',
          preferredRole: 'Full Stack Engineer',
          experienceLevel: 4,
          weeklyHours: 15,
          availabilityMask: 0b111111111111111111111,
          openToInvites: true,
        },
      },
    },
  });

  const reactId = skillMap.get('React');
  const nodeId = skillMap.get('Node.js');
  const mlId = skillMap.get('Machine Learning');
  const figmaId = skillMap.get('Figma');
  const uxId = skillMap.get('UX Research');
  const healthInterest = interestMap.get('Healthcare & HealthTech');
  const aiInterest = interestMap.get('Artificial Intelligence');

  if (reactId && nodeId) {
    await prisma.userSkill.createMany({
      data: [
        { userId: ana.id, skillId: reactId, proficiency: 4 },
        { userId: ana.id, skillId: nodeId, proficiency: 4 },
      ],
      skipDuplicates: true,
    });
  }

  if (healthInterest && aiInterest) {
    await prisma.userInterest.createMany({
      data: [
        { userId: ana.id, interestId: healthInterest },
        { userId: ana.id, interestId: aiInterest },
      ],
      skipDuplicates: true,
    });
  }

  // 2. Dev Designer (UI/UX)
  const dev = await prisma.user.upsert({
    where: { email: 'dev.designer@example.com' },
    update: {},
    create: {
      email: 'dev.designer@example.com',
      passwordHash,
      name: 'Dev Designer',
      profile: {
        create: {
          headline: 'Product & Visual Designer',
          bio: 'Creating empathetic and functional user interfaces. Figma wizard with strong research and design system foundation.',
          university: 'School of Design',
          preferredRole: 'UI/UX Designer',
          experienceLevel: 4,
          weeklyHours: 14,
          availabilityMask: 0b111111111111111111111,
          openToInvites: true,
        },
      },
    },
  });

  if (figmaId && uxId) {
    await prisma.userSkill.createMany({
      data: [
        { userId: dev.id, skillId: figmaId, proficiency: 5 },
        { userId: dev.id, skillId: uxId, proficiency: 4 },
      ],
      skipDuplicates: true,
    });
  }

  if (healthInterest && aiInterest) {
    await prisma.userInterest.createMany({
      data: [
        { userId: dev.id, interestId: healthInterest },
        { userId: dev.id, interestId: aiInterest },
      ],
      skipDuplicates: true,
    });
  }

  // 3. Mira ML (AI Engineer)
  const mira = await prisma.user.upsert({
    where: { email: 'mira.ml@example.com' },
    update: {},
    create: {
      email: 'mira.ml@example.com',
      passwordHash,
      name: 'Mira ML',
      profile: {
        create: {
          headline: 'Machine Learning & NLP Specialist',
          bio: 'Building applied AI systems and RAG pipelines for healthcare and science.',
          university: 'Tech Institute',
          preferredRole: 'AI/ML Engineer',
          experienceLevel: 4,
          weeklyHours: 12,
          availabilityMask: 0b111111111111111111111,
          openToInvites: true,
        },
      },
    },
  });

  const pythonId = skillMap.get('Python');
  if (mlId && pythonId) {
    await prisma.userSkill.createMany({
      data: [
        { userId: mira.id, skillId: mlId, proficiency: 4 },
        { userId: mira.id, skillId: pythonId, proficiency: 4 },
      ],
      skipDuplicates: true,
    });
  }

  if (aiInterest) {
    await prisma.userInterest.createMany({
      data: [{ userId: mira.id, interestId: aiInterest }],
      skipDuplicates: true,
    });
  }

  // 4. Seed Project: "AI Healthcare App" led by Ana
  let project = await prisma.project.findFirst({
    where: { leaderId: ana.id, title: 'AI Healthcare App' },
  });

  if (!project) {
    project = await prisma.project.create({
      data: {
        leaderId: ana.id,
        title: 'AI Healthcare App',
        description:
          'An intelligent diagnostic assistant and patient follow-up web platform built for high-stakes medical triage during emergency events.',
        eventName: 'Global HealthTech Hackathon 2026',
        maxTeamSize: 4,
        requiredHours: 12,
        targetExperience: 3,
        members: {
          create: {
            userId: ana.id,
            role: 'Team Lead & Backend',
            isLeader: true,
          },
        },
        events: {
          create: {
            type: 'PROJECT_CREATED',
            actorId: ana.id,
            payload: { message: 'Project initialized by leader Ana' },
          },
        },
      },
    });

    // Add requirements
    const reqs = [
      { skillId: reactId, minProficiency: 3, weight: 1.0 },
      { skillId: nodeId, minProficiency: 3, weight: 1.0 },
      { skillId: mlId, minProficiency: 3, weight: 1.5 },
      { skillId: figmaId, minProficiency: 3, weight: 1.5 },
      { skillId: uxId, minProficiency: 3, weight: 1.0 },
    ].filter((r) => r.skillId);

    for (const r of reqs) {
      await prisma.projectRequiredSkill.create({
        data: {
          projectId: project.id,
          skillId: r.skillId,
          minProficiency: r.minProficiency,
          weight: r.weight,
        },
      });
    }

    // Add domains
    if (healthInterest && aiInterest) {
      await prisma.projectDomain.createMany({
        data: [
          { projectId: project.id, interestId: healthInterest },
          { projectId: project.id, interestId: aiInterest },
        ],
      });
    }
  }

  console.log('Seeded demo users and primary AI Healthcare App project.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CandidateCard } from '../src/components/matching/CandidateCard.jsx';

const mockBreakdown = [
  { name: 'skillMatch', weight: 0.35, value: 0.5, contribution: 0.175, details: { filledGaps: ['Figma'] } },
  { name: 'interestAlignment', weight: 0.20, value: 1.0, contribution: 0.20, details: {} },
  { name: 'availability', weight: 0.15, value: 1.0, contribution: 0.15, details: {} },
  { name: 'experience', weight: 0.15, value: 1.0, contribution: 0.15, details: {} },
  { name: 'teamBalance', weight: 0.15, value: 0.65, contribution: 0.098, details: {} },
];

const mockCandidate = {
  id: 'c-designer',
  name: 'Dev Designer',
  headline: 'UI/UX Specialist & Design Systems Architect',
  university: 'Design Academy',
  preferredRole: 'Designer',
  weeklyHours: 15,
  experienceLevel: 3,
};

describe('CandidateCard', () => {
  it('FC1: renders formatted score of 77.3%', () => {
    render(
      <CandidateCard
        candidate={mockCandidate}
        score={77.3}
        filledGaps={['Figma']}
        breakdown={mockBreakdown}
      />,
    );

    expect(screen.getByText('77.3%')).toBeInTheDocument();
    expect(screen.getByText('Dev Designer')).toBeInTheDocument();
  });

  it('FC2: renders a chip per filled gap', () => {
    render(
      <CandidateCard
        candidate={mockCandidate}
        score={77.3}
        filledGaps={['Figma', 'UX Research']}
        breakdown={mockBreakdown}
      />,
    );

    expect(screen.getByText('Figma')).toBeInTheDocument();
    expect(screen.getByText('UX Research')).toBeInTheDocument();
  });

  it('FC3: connect button is disabled and shows pending when requestStatus is PENDING', () => {
    const handleConnect = vi.fn();
    render(
      <CandidateCard
        candidate={mockCandidate}
        score={77.3}
        filledGaps={['Figma']}
        breakdown={mockBreakdown}
        onConnect={handleConnect}
        requestStatus="PENDING"
      />,
    );

    const button = screen.getByRole('button', { name: /pending/i });
    expect(button).toBeDisabled();
  });

  it('FC4: score breakdown shows 5 strategy factor bars when expanded', async () => {
    const user = userEvent.setup();
    render(
      <CandidateCard
        candidate={mockCandidate}
        score={77.3}
        filledGaps={['Figma']}
        breakdown={mockBreakdown}
      />,
    );

    const toggleButton = screen.getByRole('button', { name: /view 5-factor score breakdown/i });
    await user.click(toggleButton);

    expect(screen.getByText('Skill & Gap Match')).toBeInTheDocument();
    expect(screen.getByText('Domain Interest Fit')).toBeInTheDocument();
    expect(screen.getByText('Time & Schedule Sync')).toBeInTheDocument();
    expect(screen.getByText('Experience Level Fit')).toBeInTheDocument();
    expect(screen.getByText('Team Balance & Synergy')).toBeInTheDocument();
  });
});

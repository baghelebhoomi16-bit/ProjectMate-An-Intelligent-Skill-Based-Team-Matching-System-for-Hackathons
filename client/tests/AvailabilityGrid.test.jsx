import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AvailabilityGrid } from '../src/components/profile/AvailabilityGrid.jsx';

describe('AvailabilityGrid', () => {
  it('FG1: click toggles bit and triggers onChange', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    // Render with mask = 0 (no slots checked)
    render(<AvailabilityGrid mask={0} onChange={handleChange} />);

    // Get all checkboxes (21 slots)
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(21);
    expect(checkboxes[0]).toHaveAttribute('aria-checked', 'false');

    // Click the first slot (Mon Morning -> day 0, block 0 -> bit 0)
    await user.click(checkboxes[0]);
    expect(handleChange).toHaveBeenCalledWith(1);
  });

  it('FG2: keyboard toggles using Space and Enter keys', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(<AvailabilityGrid mask={0} onChange={handleChange} />);
    const checkboxes = screen.getAllByRole('checkbox');

    // Focus and press Space on first checkbox
    checkboxes[0].focus();
    fireEvent.keyDown(checkboxes[0], { key: ' ' });
    expect(handleChange).toHaveBeenCalledWith(1);

    // Focus and press Enter on second checkbox
    fireEvent.keyDown(checkboxes[1], { key: 'Enter' });
    expect(handleChange).toHaveBeenCalledWith(1 << 3); // day 1, block 0 = bit 3 = 8
  });

  it('FG3: onChange emits correct mask when unchecking an existing slot', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    // Mask with day 0 block 0 set (1)
    render(<AvailabilityGrid mask={1} onChange={handleChange} />);
    const checkboxes = screen.getAllByRole('checkbox');

    expect(checkboxes[0]).toHaveAttribute('aria-checked', 'true');

    // Clicking it should toggle bit 0 off => new mask 0
    await user.click(checkboxes[0]);
    expect(handleChange).toHaveBeenCalledWith(0);
  });
});

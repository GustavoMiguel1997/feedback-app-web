import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Tags } from './Tags';

const TAGS = [
  { id: 'all', label: 'All' },
  { id: 'ui', label: 'UI' },
  { id: 'bug', label: 'Bug' },
];

describe('Tags', () => {
  it('renders every tag label', () => {
    render(<Tags tags={TAGS} actived="all" onClick={vi.fn()} />);
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('UI')).toBeInTheDocument();
    expect(screen.getByText('Bug')).toBeInTheDocument();
  });

  it('calls onClick with the selected tag id', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Tags tags={TAGS} actived="all" onClick={onClick} />);
    await user.click(screen.getByText('Bug'));

    expect(onClick).toHaveBeenCalledWith('bug');
  });
});

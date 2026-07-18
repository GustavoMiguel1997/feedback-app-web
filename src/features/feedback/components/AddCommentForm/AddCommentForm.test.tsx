import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/contexts/UserContext', () => ({
  useUser: () => ({
    uid: 'u1',
    email: 'u@e.com',
    displayName: 'U',
    photoURL: null,
  }),
}));

import { AddCommentForm } from './AddCommentForm';

describe('AddCommentForm', () => {
  it('shows the remaining character count and updates as you type', async () => {
    const user = userEvent.setup();
    render(<AddCommentForm onSubmit={vi.fn().mockResolvedValue(undefined)} />);

    expect(screen.getByText('250 characters left')).toBeInTheDocument();

    await user.type(screen.getByRole('textbox'), 'Hello');
    expect(screen.getByText('245 characters left')).toBeInTheDocument();
  });

  it('disables the submit button until there is content', async () => {
    const user = userEvent.setup();
    render(<AddCommentForm onSubmit={vi.fn().mockResolvedValue(undefined)} />);

    const postButton = screen.getByRole('button', { name: /post comment/i });
    expect(postButton).toBeDisabled();

    await user.type(screen.getByRole('textbox'), 'Nice idea');
    expect(postButton).toBeEnabled();
  });

  it('submits the trimmed content', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<AddCommentForm onSubmit={onSubmit} />);

    await user.type(screen.getByRole('textbox'), '  Great work  ');
    await user.click(screen.getByRole('button', { name: /post comment/i }));

    expect(onSubmit).toHaveBeenCalledWith('Great work');
  });
});

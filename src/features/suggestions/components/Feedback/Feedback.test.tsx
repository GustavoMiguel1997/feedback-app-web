import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Feedback } from './Feedback';

describe('Feedback card', () => {
  it('renders the feedback content, upvotes and comment count', () => {
    render(
      <Feedback
        title="Add dark mode"
        detail="Please add a dark theme"
        category="feature"
        upvotes={12}
        comments={4}
        onUpvote={vi.fn()}
        onOpen={vi.fn()}
      />,
    );

    expect(screen.getByText('Add dark mode')).toBeInTheDocument();
    expect(screen.getByText('Please add a dark theme')).toBeInTheDocument();
    expect(screen.getByText('feature')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
  });

  it('calls onUpvote without opening the detail (stopPropagation)', async () => {
    const user = userEvent.setup();
    const onUpvote = vi.fn();
    const onOpen = vi.fn();

    render(
      <Feedback
        title="Add dark mode"
        detail="detail"
        category="ui"
        upvotes={1}
        comments={0}
        onUpvote={onUpvote}
        onOpen={onOpen}
      />,
    );

    await user.click(screen.getByRole('button'));

    expect(onUpvote).toHaveBeenCalledTimes(1);
    expect(onOpen).not.toHaveBeenCalled();
  });

  it('opens the detail when the card body is clicked', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();

    render(
      <Feedback
        title="Add dark mode"
        detail="detail"
        category="ui"
        upvotes={1}
        comments={0}
        onUpvote={vi.fn()}
        onOpen={onOpen}
      />,
    );

    await user.click(screen.getByText('Add dark mode'));

    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});

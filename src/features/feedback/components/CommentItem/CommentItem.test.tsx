import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { CommentItem } from './CommentItem';

describe('CommentItem', () => {
  it('renders author, username and content', () => {
    render(
      <CommentItem
        id="c1"
        authorName="Anne Valentine"
        authorUsername="annev1990"
        content="Great idea!"
      />,
    );

    expect(screen.getByText('Anne Valentine')).toBeInTheDocument();
    expect(screen.getByText('@annev1990')).toBeInTheDocument();
    expect(screen.getByText('Great idea!')).toBeInTheDocument();
  });

  it('shows the reply prefix for replies', () => {
    render(
      <CommentItem
        id="c1"
        authorName="Anne"
        authorUsername="annev"
        content="I agree"
        replyingTo="elijah"
        isReply
      />,
    );

    expect(screen.getByText('@elijah')).toBeInTheDocument();
  });

  it('shows the delete button only to the comment author', () => {
    const { rerender } = render(
      <CommentItem
        id="c1"
        authorName="Anne"
        authorUsername="annev"
        content="text"
        currentUserId="u1"
        authorId="u1"
        onDelete={vi.fn()}
      />,
    );
    expect(screen.getByText('Delete')).toBeInTheDocument();

    rerender(
      <CommentItem
        id="c1"
        authorName="Anne"
        authorUsername="annev"
        content="text"
        currentUserId="u2"
        authorId="u1"
        onDelete={vi.fn()}
      />,
    );
    expect(screen.queryByText('Delete')).not.toBeInTheDocument();
  });

  it('calls onReply when the reply button is clicked', async () => {
    const user = userEvent.setup();
    const onReply = vi.fn();

    render(
      <CommentItem
        id="c1"
        authorName="Anne"
        authorUsername="annev"
        content="text"
        onReply={onReply}
      />,
    );

    await user.click(screen.getByText('Reply'));
    expect(onReply).toHaveBeenCalledTimes(1);
  });
});

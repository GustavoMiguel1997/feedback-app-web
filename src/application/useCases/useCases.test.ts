/* eslint-disable @typescript-eslint/unbound-method -- asserting on vi.fn() mock methods */
import { describe, expect, it, vi } from 'vitest';

import {
  Feedback,
  FeedbackCategory,
  FeedbackStatus,
  FeedbackWithUpvote,
} from '@/domain/models/Feedback';
import { CommentRepository } from '@/domain/repositories/CommentRepository';
import { FeedbackRepository } from '@/domain/repositories/FeedbackRepository';

import { createComment } from './createComment';
import { createFeedback } from './createFeedback';
import { deleteComment } from './deleteComment';
import { deleteFeedback } from './deleteFeedback';
import { getCommentCount } from './getCommentCount';
import { getCommentsByFeedback } from './getCommentsByFeedback';
import { getFeedbacks } from './getFeedbacks';
import { getFeedbacksWithMeta } from './getFeedbacksWithMeta';
import { getFeedbacksWithUserUpvote } from './getFeedbacksWithUserUpvote';
import { toggleUpvote } from './toggleUpvote';
import { updateFeedback } from './updateFeedback';

function makeFeedback(overrides: Partial<Feedback> = {}): Feedback {
  return {
    id: 'f1',
    authorId: 'author-1',
    title: 'A valid title',
    category: FeedbackCategory.FEATURE,
    status: FeedbackStatus.SUGGESTION,
    detail: 'A sufficiently long detail',
    createdAt: new Date(),
    updatedAt: new Date(),
    upvoteCount: 0,
    ...overrides,
  };
}

function makeFeedbackRepo(
  overrides: Partial<FeedbackRepository> = {},
): FeedbackRepository {
  return {
    getAll: vi.fn(),
    getAllWithUserUpvote: vi.fn(),
    getById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    toggleUpvote: vi.fn(),
    ...overrides,
  };
}

function makeCommentRepo(
  overrides: Partial<CommentRepository> = {},
): CommentRepository {
  return {
    getByFeedbackId: vi.fn(),
    create: vi.fn(),
    delete: vi.fn(),
    getCommentCount: vi.fn(),
    ...overrides,
  };
}

describe('createFeedback', () => {
  it('rejects titles shorter than 3 characters', async () => {
    const repo = makeFeedbackRepo();
    await expect(
      createFeedback(repo, {
        authorId: 'u1',
        title: 'ab',
        category: FeedbackCategory.UI,
        detail: 'long enough detail',
      }),
    ).rejects.toThrow(/at least 3 characters/);
    expect(repo.create).not.toHaveBeenCalled();
  });

  it('rejects details shorter than 10 characters', async () => {
    const repo = makeFeedbackRepo();
    await expect(
      createFeedback(repo, {
        authorId: 'u1',
        title: 'valid title',
        category: FeedbackCategory.UI,
        detail: 'short',
      }),
    ).rejects.toThrow(/at least 10 characters/);
  });

  it('trims and forwards a valid feedback to the repository', async () => {
    const created = makeFeedback();
    const repo = makeFeedbackRepo({ create: vi.fn().mockResolvedValue(created) });

    const result = await createFeedback(repo, {
      authorId: 'u1',
      title: '  valid title  ',
      category: FeedbackCategory.UI,
      detail: '  long enough detail  ',
    });

    expect(repo.create).toHaveBeenCalledWith({
      authorId: 'u1',
      title: 'valid title',
      category: FeedbackCategory.UI,
      detail: 'long enough detail',
    });
    expect(result).toBe(created);
  });
});

describe('toggleUpvote', () => {
  it('throws when the feedback does not exist', async () => {
    const repo = makeFeedbackRepo({ getById: vi.fn().mockResolvedValue(null) });
    await expect(toggleUpvote(repo, 'f1', 'u1')).rejects.toThrow(
      /não encontrado/,
    );
    expect(repo.toggleUpvote).not.toHaveBeenCalled();
  });

  it('prevents a user from upvoting their own feedback', async () => {
    const repo = makeFeedbackRepo({
      getById: vi.fn().mockResolvedValue(makeFeedback({ authorId: 'u1' })),
    });
    await expect(toggleUpvote(repo, 'f1', 'u1')).rejects.toThrow(
      /próprio feedback/,
    );
    expect(repo.toggleUpvote).not.toHaveBeenCalled();
  });

  it('toggles the upvote for another user', async () => {
    const repo = makeFeedbackRepo({
      getById: vi.fn().mockResolvedValue(makeFeedback({ authorId: 'other' })),
    });
    await toggleUpvote(repo, 'f1', 'u1');
    expect(repo.toggleUpvote).toHaveBeenCalledWith('f1', 'u1');
  });
});

describe('updateFeedback', () => {
  it('rejects updates from non-authors', async () => {
    const repo = makeFeedbackRepo({
      getById: vi.fn().mockResolvedValue(makeFeedback({ authorId: 'author' })),
    });
    await expect(
      updateFeedback(repo, 'f1', 'intruder', { title: 'new' }),
    ).rejects.toThrow(/only update your own/);
    expect(repo.update).not.toHaveBeenCalled();
  });

  it('applies updates for the author', async () => {
    const repo = makeFeedbackRepo({
      getById: vi.fn().mockResolvedValue(makeFeedback({ authorId: 'author' })),
    });
    await updateFeedback(repo, 'f1', 'author', {
      status: FeedbackStatus.PLANNED,
    });
    expect(repo.update).toHaveBeenCalledWith('f1', {
      status: FeedbackStatus.PLANNED,
    });
  });
});

describe('deleteFeedback', () => {
  it('rejects deletion from non-authors', async () => {
    const repo = makeFeedbackRepo({
      getById: vi.fn().mockResolvedValue(makeFeedback({ authorId: 'author' })),
    });
    await expect(deleteFeedback(repo, 'f1', 'intruder')).rejects.toThrow(
      /only delete your own/,
    );
    expect(repo.delete).not.toHaveBeenCalled();
  });

  it('deletes for the author', async () => {
    const repo = makeFeedbackRepo({
      getById: vi.fn().mockResolvedValue(makeFeedback({ authorId: 'author' })),
    });
    await deleteFeedback(repo, 'f1', 'author');
    expect(repo.delete).toHaveBeenCalledWith('f1');
  });
});

describe('createComment', () => {
  it('rejects comments longer than 250 characters', async () => {
    const repo = makeCommentRepo();
    await expect(
      createComment(repo, {
        feedbackId: 'f1',
        userId: 'u1',
        userName: 'User',
        userUsername: 'user',
        content: 'x'.repeat(251),
      }),
    ).rejects.toThrow(/250 characters/);
    expect(repo.create).not.toHaveBeenCalled();
  });

  it('rejects empty comments', async () => {
    const repo = makeCommentRepo();
    await expect(
      createComment(repo, {
        feedbackId: 'f1',
        userId: 'u1',
        userName: 'User',
        userUsername: 'user',
        content: '   ',
      }),
    ).rejects.toThrow(/cannot be empty/);
  });

  it('creates a valid trimmed comment', async () => {
    const repo = makeCommentRepo({ create: vi.fn().mockResolvedValue({}) });
    await createComment(repo, {
      feedbackId: 'f1',
      userId: 'u1',
      userName: 'User',
      userUsername: 'user',
      content: '  hello  ',
    });
    expect(repo.create).toHaveBeenCalledWith(
      expect.objectContaining({ content: 'hello', authorId: 'u1' }),
    );
  });
});

describe('getFeedbacksWithMeta', () => {
  it('attaches comment counts to each feedback', async () => {
    const feedbacks: FeedbackWithUpvote[] = [
      makeFeedback({ id: 'f1' }),
      makeFeedback({ id: 'f2' }),
    ];
    const feedbackRepo = makeFeedbackRepo({
      getAllWithUserUpvote: vi.fn().mockResolvedValue(feedbacks),
    });
    const commentRepo = makeCommentRepo({
      getCommentCount: vi
        .fn()
        .mockImplementation((id: string) =>
          Promise.resolve(id === 'f1' ? 3 : 7),
        ),
    });

    const result = await getFeedbacksWithMeta(feedbackRepo, commentRepo, 'u1');

    expect(result[0].commentCount).toBe(3);
    expect(result[1].commentCount).toBe(7);
  });

  it('requires an authenticated user', async () => {
    await expect(
      getFeedbacksWithMeta(makeFeedbackRepo(), makeCommentRepo(), ''),
    ).rejects.toThrow(/User ID is required/);
  });
});

describe('getFeedbacks', () => {
  it('filters out feedbacks missing a title or detail', async () => {
    const repo = makeFeedbackRepo({
      getAll: vi.fn().mockResolvedValue([
        makeFeedback({ id: 'ok' }),
        makeFeedback({ id: 'no-title', title: '' }),
        makeFeedback({ id: 'no-detail', detail: '' }),
      ]),
    });

    const result = await getFeedbacks(repo);

    expect(result.map((f) => f.id)).toEqual(['ok']);
  });
});

describe('getFeedbacksWithUserUpvote', () => {
  it('requires an authenticated user', async () => {
    await expect(
      getFeedbacksWithUserUpvote(makeFeedbackRepo(), ''),
    ).rejects.toThrow(/User ID is required/);
  });

  it('delegates to the repository with the user id', async () => {
    const feedbacks = [makeFeedback({ id: 'f1' })];
    const repo = makeFeedbackRepo({
      getAllWithUserUpvote: vi.fn().mockResolvedValue(feedbacks),
    });

    const result = await getFeedbacksWithUserUpvote(repo, 'u1');

    expect(repo.getAllWithUserUpvote).toHaveBeenCalledWith('u1');
    expect(result).toBe(feedbacks);
  });
});

describe('getCommentsByFeedback', () => {
  it('throws when no feedback id is provided', async () => {
    await expect(
      getCommentsByFeedback(makeCommentRepo(), ''),
    ).rejects.toThrow(/Feedback ID is required/);
  });

  it('delegates to the repository', async () => {
    const repo = makeCommentRepo({
      getByFeedbackId: vi.fn().mockResolvedValue([]),
    });
    await getCommentsByFeedback(repo, 'f1');
    expect(repo.getByFeedbackId).toHaveBeenCalledWith('f1');
  });
});

describe('getCommentCount', () => {
  it('returns 0 without hitting the repository when id is empty', async () => {
    const repo = makeCommentRepo();
    await expect(getCommentCount(repo, '')).resolves.toBe(0);
    expect(repo.getCommentCount).not.toHaveBeenCalled();
  });

  it('delegates to the repository for a valid id', async () => {
    const repo = makeCommentRepo({
      getCommentCount: vi.fn().mockResolvedValue(4),
    });
    await expect(getCommentCount(repo, 'f1')).resolves.toBe(4);
    expect(repo.getCommentCount).toHaveBeenCalledWith('f1');
  });
});

describe('deleteComment', () => {
  it('requires a comment id', async () => {
    const repo = makeCommentRepo();
    await expect(deleteComment(repo, '', 'u1')).rejects.toThrow(
      /Comment ID is required/,
    );
    expect(repo.delete).not.toHaveBeenCalled();
  });

  it('requires an authenticated user', async () => {
    const repo = makeCommentRepo();
    await expect(deleteComment(repo, 'c1', '')).rejects.toThrow(
      /must be authenticated/,
    );
    expect(repo.delete).not.toHaveBeenCalled();
  });

  it('deletes a comment for an authenticated user', async () => {
    const repo = makeCommentRepo({ delete: vi.fn().mockResolvedValue(undefined) });
    await deleteComment(repo, 'c1', 'u1');
    expect(repo.delete).toHaveBeenCalledWith('c1');
  });
});

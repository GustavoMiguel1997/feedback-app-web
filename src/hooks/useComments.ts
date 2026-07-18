/**
 * Comments Hooks
 *
 * React hooks for managing comments using React Query and Clean Architecture.
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useContext } from 'react';

import { createComment } from '@/application/useCases/createComment';
import { deleteComment } from '@/application/useCases/deleteComment';
import { getCommentCount } from '@/application/useCases/getCommentCount';
import { getCommentsByFeedback } from '@/application/useCases/getCommentsByFeedback';
import { NotificationContext } from '@/contexts/NotificationContext';
import { commentRepository } from '@/infrastructure/firebase';

/**
 * Hook: Get comments for a specific feedback
 */
export function useComments(feedbackId: string | undefined) {
  return useQuery({
    queryKey: ['comments', feedbackId],
    queryFn: async () =>
      feedbackId
        ? await getCommentsByFeedback(commentRepository, feedbackId)
        : [],
    enabled: !!feedbackId,
  });
}

/**
 * Hook: Get comment count for a feedback
 */
export function useCommentCount(feedbackId: string | undefined) {
  return useQuery({
    queryKey: ['commentCount', feedbackId],
    queryFn: async () =>
      feedbackId ? await getCommentCount(commentRepository, feedbackId) : 0,
    enabled: !!feedbackId,
  });
}

/**
 * Hook: Create a new comment or reply
 */
export function useCreateComment() {
  const queryClient = useQueryClient();
  const notificationContext = useContext(NotificationContext);
  const notify = notificationContext?.notify;

  return useMutation({
    mutationFn: async (input: {
      feedbackId: string;
      userId: string;
      userName: string;
      userUsername: string;
      userAvatar?: string;
      content: string;
      replyingTo?: string;
    }) => await createComment(commentRepository, input),
    onSuccess: (_, variables) => {
      // Invalidate comments query to refetch
      void queryClient.invalidateQueries({
        queryKey: ['comments', variables.feedbackId],
      });
      void queryClient.invalidateQueries({
        queryKey: ['commentCount', variables.feedbackId],
      });
      // Card comment counts live inside the feedbacks query
      void queryClient.invalidateQueries({ queryKey: ['feedbacks'] });

      notify?.success({
        message: 'Success',
        description: variables.replyingTo
          ? 'Reply posted successfully!'
          : 'Comment posted successfully!',
      });
    },
    onError: (error: Error) => {
      notify?.error({
        message: 'Error',
        description: error.message || 'Failed to post comment',
      });
    },
  });
}

/**
 * Hook: Delete a comment
 */
export function useDeleteComment() {
  const queryClient = useQueryClient();
  const notificationContext = useContext(NotificationContext);
  const notify = notificationContext?.notify;

  return useMutation({
    mutationFn: async ({
      commentId,
      userId,
    }: {
      commentId: string;
      userId: string;
      feedbackId: string;
    }) => {
      await deleteComment(commentRepository, commentId, userId);
    },
    onSuccess: (_, variables) => {
      // Invalidate comments query to refetch
      void queryClient.invalidateQueries({
        queryKey: ['comments', variables.feedbackId],
      });
      void queryClient.invalidateQueries({
        queryKey: ['commentCount', variables.feedbackId],
      });
      // Card comment counts live inside the feedbacks query
      void queryClient.invalidateQueries({ queryKey: ['feedbacks'] });

      notify?.success({
        message: 'Success',
        description: 'Comment deleted successfully!',
      });
    },
    onError: (error: Error) => {
      notify?.error({
        message: 'Error',
        description: error.message || 'Failed to delete comment',
      });
    },
  });
}

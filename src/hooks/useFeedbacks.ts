/**
 * UI Hook: useFeedbacks
 *
 * This hook connects React components to the application layer.
 *
 * Responsibilities:
 * - Manage UI state (loading, error)
 * - Call use cases
 * - Handle React Query cache
 *
 * It must NOT:
 * - Import Firebase directly
 * - Contain business logic
 * - Access repositories directly
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  deleteFeedback as deleteFeedbackUseCase,
  getFeedbacksWithMeta,
  toggleUpvote as toggleUpvoteUseCase,
  updateFeedback as updateFeedbackUseCase,
} from '@/application/useCases';
import { useUser } from '@/contexts/UserContext';
import type { Feedback, FeedbackWithMeta } from '@/domain/models/Feedback';
import { commentRepository, feedbackRepository } from '@/infrastructure/firebase';

export const FEEDBACKS_QUERY_KEY = 'feedbacks';

export function useFeedbacks() {
  const user = useUser();

  return useQuery({
    queryKey: [FEEDBACKS_QUERY_KEY, user?.uid],
    queryFn: () => {
      if (!user) throw new Error('User not authenticated');
      // Call use case, passing the repositories
      return getFeedbacksWithMeta(
        feedbackRepository,
        commentRepository,
        user.uid,
      );
    },
    enabled: !!user,
  });
}

export function useUpdateFeedback() {
  const user = useUser();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: { id: string; updates: Partial<Feedback> }) => {
      if (!user) throw new Error('User not authenticated');
      return updateFeedbackUseCase(
        feedbackRepository,
        input.id,
        user.uid,
        input.updates,
      );
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [FEEDBACKS_QUERY_KEY] });
    },
  });
}

export function useDeleteFeedback() {
  const user = useUser();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (feedbackId: string) => {
      if (!user) throw new Error('User not authenticated');
      return deleteFeedbackUseCase(feedbackRepository, feedbackId, user.uid);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [FEEDBACKS_QUERY_KEY] });
    },
  });
}

export function useToggleUpvote() {
  const user = useUser();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (feedbackId: string) => {
      if (!user) throw new Error('User not authenticated');
      // Call use case, passing the repository
      return toggleUpvoteUseCase(feedbackRepository, feedbackId, user.uid);
    },
    // Optimistically flip the upvote so the UI responds instantly instead of
    // waiting for the (relatively expensive) refetch of the whole board.
    onMutate: async (feedbackId: string) => {
      if (!user) return undefined;

      const queryKey = [FEEDBACKS_QUERY_KEY, user.uid];
      await queryClient.cancelQueries({ queryKey });

      const previous =
        queryClient.getQueryData<FeedbackWithMeta[]>(queryKey);

      queryClient.setQueryData<FeedbackWithMeta[]>(queryKey, (old) =>
        old?.map((feedback) => {
          if (feedback.id !== feedbackId) return feedback;
          const userHasUpvoted = !feedback.userHasUpvoted;
          return {
            ...feedback,
            userHasUpvoted,
            upvoteCount: Math.max(
              feedback.upvoteCount + (userHasUpvoted ? 1 : -1),
              0,
            ),
          };
        }),
      );

      return { previous, queryKey };
    },
    onError: (_error, _feedbackId, context) => {
      // Roll back to the pre-mutation snapshot (e.g. voting on own feedback).
      if (context?.previous) {
        queryClient.setQueryData(context.queryKey, context.previous);
      }
    },
    onSettled: () => {
      // Reconcile with the server once the mutation resolves.
      void queryClient.invalidateQueries({ queryKey: [FEEDBACKS_QUERY_KEY] });
    },
  });
}

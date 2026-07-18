import { Empty, Spin } from 'antd';
import { useState } from 'react';


import { useUser } from '@/contexts/UserContext';
import type { CommentWithReplies } from '@/domain/models/Comment';
import { useCreateComment, useDeleteComment } from '@/hooks/useComments';

import { AddCommentForm } from '../AddCommentForm/AddCommentForm';
import { CommentItem } from '../CommentItem/CommentItem';
import styles from '../CommentList/styles.module.css';

interface CommentListProps {
  feedbackId: string;
  comments: CommentWithReplies[];
  isLoading?: boolean;
}

export function CommentList({
  feedbackId,
  comments,
  isLoading = false,
}: CommentListProps) {
  const user = useUser();
  const createCommentMutation = useCreateComment();
  const deleteCommentMutation = useDeleteComment();

  const [replyingTo, setReplyingTo] = useState<{
    commentId: string;
    username: string;
  } | null>(null);

  const handleCreateComment = async (content: string) => {
    if (!user?.uid) return;

    await createCommentMutation.mutateAsync({
      feedbackId,
      userId: user.uid,
      userName: user.displayName ?? 'Anonymous',
      userUsername: user.email?.split('@')[0] ?? 'user',
      userAvatar: user.photoURL ?? undefined,
      content,
    });
  };

  const handleCreateReply = async (
    content: string,
    replyToUsername: string,
  ) => {
    if (!user?.uid) return;

    await createCommentMutation.mutateAsync({
      feedbackId,
      userId: user.uid,
      userName: user.displayName ?? 'Anonymous',
      userUsername: user.email?.split('@')[0] ?? 'user',
      userAvatar: user.photoURL ?? undefined,
      content,
      replyingTo: replyToUsername,
    });
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!user?.uid) return;

    await deleteCommentMutation.mutateAsync({
      commentId,
      userId: user.uid,
      feedbackId,
    });
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Spin size="large" />
      </div>
    );
  }

  const commentCount = comments.reduce(
    (acc, comment) => acc + 1 + comment.replies.length,
    0,
  );

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{commentCount} Comments</h2>

      {comments.length === 0 ? (
        <Empty
          description="No comments yet. Be the first to comment!"
          className={styles.empty}
        />
      ) : (
        <div className={styles.commentsList}>
          {comments.map((comment) => {
            if (!comment.id) return null;
            const commentId = comment.id;

            return (
              <div key={commentId} className={styles.commentThread}>
                <CommentItem
                  id={commentId}
                  authorName={comment.authorName}
                  authorUsername={comment.authorUsername}
                  authorAvatar={comment.authorAvatar}
                  content={comment.content}
                  currentUserId={user?.uid}
                  authorId={comment.authorId}
                  onReply={() => {
                    setReplyingTo({
                      commentId,
                      username: comment.authorUsername,
                    });
                  }}
                  onDelete={() => {
                    void handleDeleteComment(commentId);
                  }}
                />

                {/* Replies */}
                {comment.replies.length > 0 && (
                  <div className={styles.replies}>
                    {comment.replies.map((reply) => {
                      if (!reply.id) return null;
                      const replyId = reply.id;

                      return (
                        <CommentItem
                          key={replyId}
                          id={replyId}
                          authorName={reply.authorName}
                          authorUsername={reply.authorUsername}
                          authorAvatar={reply.authorAvatar}
                          content={reply.content}
                          replyingTo={reply.replyingTo}
                          isReply
                          currentUserId={user?.uid}
                          authorId={reply.authorId}
                          onReply={() => {
                            setReplyingTo({
                              commentId,
                              username: reply.authorUsername,
                            });
                          }}
                          onDelete={() => {
                            void handleDeleteComment(replyId);
                          }}
                        />
                      );
                    })}
                  </div>
                )}

                {/* Reply form for this comment */}
                {replyingTo?.commentId === commentId && replyingTo.username && (
                  <div className={styles.replyForm}>
                    <AddCommentForm
                      replyingTo={commentId}
                      replyingToUsername={replyingTo.username}
                      onSubmit={(content) => {
                        return handleCreateReply(content, replyingTo.username);
                      }}
                      onCancel={() => {
                        setReplyingTo(null);
                      }}
                      placeholder={`Reply to @${replyingTo.username}...`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Main comment form */}
      <div className={styles.addCommentSection}>
        <h3 className={styles.addCommentTitle}>Add Comment</h3>
        <AddCommentForm onSubmit={handleCreateComment} />
      </div>
    </div>
  );
}

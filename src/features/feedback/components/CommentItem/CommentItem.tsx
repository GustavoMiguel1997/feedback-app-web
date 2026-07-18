import { Avatar } from 'antd';

import styles from './styles.module.css';

interface CommentItemProps {
  id: string;
  authorName: string;
  authorUsername: string;
  authorAvatar?: string;
  content: string;
  replyingTo?: string;
  isReply?: boolean;
  currentUserId?: string;
  authorId?: string;
  onReply?: () => void;
  onDelete?: () => void;
}

export function CommentItem({
  authorName,
  authorUsername,
  authorAvatar,
  content,
  replyingTo,
  isReply = false,
  currentUserId,
  authorId,
  onReply,
  onDelete,
}: CommentItemProps) {
  const isAuthor = currentUserId && authorId && currentUserId === authorId;

  return (
    <div className={isReply ? styles.commentReply : styles.commentItem}>
      <Avatar
        src={authorAvatar}
        alt={authorName}
        size={40}
        className={styles.avatar}
      >
        {authorName.charAt(0).toUpperCase()}
      </Avatar>

      <div className={styles.commentContent}>
        <div className={styles.commentHeader}>
          <div className={styles.authorInfo}>
            <h4 className={styles.authorName}>{authorName}</h4>
            <p className={styles.authorUsername}>@{authorUsername}</p>
          </div>

          <div className={styles.actions}>
            {onReply && (
              <button
                type="button"
                onClick={onReply}
                className={styles.replyButton}
              >
                Reply
              </button>
            )}
            {isAuthor && onDelete && (
              <button
                type="button"
                onClick={onDelete}
                className={styles.deleteButton}
              >
                Delete
              </button>
            )}
          </div>
        </div>

        <p className={styles.commentText}>
          {replyingTo && (
            <span className={styles.replyingTo}>@{replyingTo} </span>
          )}
          {content}
        </p>
      </div>
    </div>
  );
}

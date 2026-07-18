import { Button, Input } from 'antd';
import { useState } from 'react';


import { useUser } from '@/contexts/UserContext';

import styles from './styles.module.css';

const { TextArea } = Input;

interface AddCommentFormProps {
  replyingTo?: string;
  replyingToUsername?: string;
  onSubmit: (content: string) => Promise<void>;
  onCancel?: () => void;
  placeholder?: string;
}

export function AddCommentForm({
  replyingTo,
  replyingToUsername,
  onSubmit,
  onCancel,
  placeholder = 'Type your comment here',
}: AddCommentFormProps) {
  const user = useUser();
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const maxChars = 250;
  const remainingChars = maxChars - content.length;

  const handleSubmit = async () => {
    if (!content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit(content.trim());
      setContent('');
      if (onCancel) onCancel();
    } catch (error) {
      console.error('Error submitting comment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className={styles.loginPrompt}>
        <p>Please log in to post a comment</p>
      </div>
    );
  }

  return (
    <div className={styles.formContainer}>
      {replyingToUsername && (
        <div className={styles.replyingToLabel}>
          Replying to @{replyingToUsername}
        </div>
      )}

      <TextArea
        value={content}
        onChange={(e) => {
          setContent(e.target.value);
        }}
        placeholder={placeholder}
        maxLength={maxChars}
        rows={3}
        className={styles.textarea}
      />

      <div className={styles.footer}>
        <span
          className={`${styles.charCount} ${remainingChars < 0 ? styles.charCountError : ''}`}
        >
          {remainingChars} characters left
        </span>

        <div className={styles.actions}>
          {onCancel && (
            <Button onClick={onCancel} disabled={isSubmitting}>
              Cancel
            </Button>
          )}
          <Button
            type="primary"
            onClick={() => {
              void handleSubmit();
            }}
            disabled={!content.trim() || remainingChars < 0}
            loading={isSubmitting}
          >
            Post {replyingTo ? 'Reply' : 'Comment'}
          </Button>
        </div>
      </div>
    </div>
  );
}

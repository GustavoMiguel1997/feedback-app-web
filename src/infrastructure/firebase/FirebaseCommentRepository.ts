/**
 * Firebase Implementation of CommentRepository
 *
 * Comments are stored in Firestore under:
 * /feedbacks/{feedbackId}/comments/{commentId}
 *
 * Structure:
 * - Comments without replyingTo are top-level
 * - Comments with replyingTo are replies
 * - Replies are grouped under their parent in the query result
 */

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  Timestamp,
} from 'firebase/firestore';

import {
  Comment,
  CommentWithReplies,
  CreateCommentDTO,
} from '@/domain/models/Comment';
import { CommentRepository } from '@/domain/repositories/CommentRepository';
import { db } from '@/firebase';

interface FirebaseCommentDoc {
  feedbackId: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar?: string;
  content: string;
  createdAt: Timestamp;
  replyingTo?: string;
}

export class FirebaseCommentRepository implements CommentRepository {
  private getCollectionPath(feedbackId: string): string {
    return `feedbacks/${feedbackId}/comments`;
  }

  private fromFirebaseDoc(id: string, doc: FirebaseCommentDoc): Comment {
    return {
      id,
      feedbackId: doc.feedbackId,
      authorId: doc.authorId,
      authorName: doc.authorName,
      authorUsername: doc.authorUsername,
      authorAvatar: doc.authorAvatar,
      content: doc.content,
      createdAt: doc.createdAt.toDate(),
      replyingTo: doc.replyingTo,
    };
  }

  private toFirebaseDoc(
    comment: Partial<Comment>,
  ): Partial<FirebaseCommentDoc> {
    const doc: Partial<FirebaseCommentDoc> = {};

    if (comment.feedbackId) doc.feedbackId = comment.feedbackId;
    if (comment.authorId) doc.authorId = comment.authorId;
    if (comment.authorName) doc.authorName = comment.authorName;
    if (comment.authorUsername) doc.authorUsername = comment.authorUsername;
    if (comment.authorAvatar) doc.authorAvatar = comment.authorAvatar;
    if (comment.content) doc.content = comment.content;
    if (comment.createdAt)
      doc.createdAt = Timestamp.fromDate(comment.createdAt);
    if (comment.replyingTo !== undefined) doc.replyingTo = comment.replyingTo;

    return doc;
  }

  async getByFeedbackId(feedbackId: string): Promise<CommentWithReplies[]> {
    const commentsRef = collection(db, this.getCollectionPath(feedbackId));
    const q = query(commentsRef, orderBy('createdAt', 'asc'));
    const snapshot = await getDocs(q);

    const allComments = snapshot.docs.map((doc) =>
      this.fromFirebaseDoc(doc.id, doc.data() as FirebaseCommentDoc),
    );

    // Separate top-level comments from replies
    const topLevelComments: CommentWithReplies[] = [];
    const repliesMap = new Map<string, Comment[]>();

    allComments.forEach((comment) => {
      if (comment.replyingTo) {
        // It's a reply - find the parent comment
        const parentComment = allComments.find(
          (c) => c.authorUsername === comment.replyingTo,
        );
        if (parentComment?.id) {
          if (!repliesMap.has(parentComment.id)) {
            repliesMap.set(parentComment.id, []);
          }
          const replies = repliesMap.get(parentComment.id);
          if (replies) {
            replies.push(comment);
          }
        }
      } else {
        // It's a top-level comment
        topLevelComments.push({
          ...comment,
          replies: [],
        });
      }
    });

    // Attach replies to their parent comments
    topLevelComments.forEach((comment) => {
      if (comment.id) {
        comment.replies = repliesMap.get(comment.id) ?? [];
      }
    });

    return topLevelComments;
  }

  async create(data: CreateCommentDTO): Promise<Comment> {
    const now = new Date();

    const newComment: Omit<Comment, 'id'> = {
      feedbackId: data.feedbackId,
      authorId: data.authorId,
      authorName: data.authorName,
      authorUsername: data.authorUsername,
      authorAvatar: data.authorAvatar,
      content: data.content,
      createdAt: now,
      replyingTo: data.replyingTo,
    };

    const commentsRef = collection(db, this.getCollectionPath(data.feedbackId));
    const docRef = await addDoc(commentsRef, this.toFirebaseDoc(newComment));

    return {
      ...newComment,
      id: docRef.id,
    };
  }

  async delete(commentId: string): Promise<void> {
    // Find and delete the comment
    // We need to search through all feedbacks to find which one contains this comment
    // In production, consider storing feedbackId in the comment document
    const feedbacksSnapshot = await getDocs(collection(db, 'feedbacks'));

    for (const feedbackDoc of feedbacksSnapshot.docs) {
      const commentRef = doc(
        db,
        `feedbacks/${feedbackDoc.id}/comments`,
        commentId,
      );
      const commentSnapshot = await getDoc(commentRef);

      if (commentSnapshot.exists()) {
        await deleteDoc(commentRef);
        return;
      }
    }

    throw new Error('Comment not found');
  }

  async getCommentCount(feedbackId: string): Promise<number> {
    const commentsRef = collection(db, this.getCollectionPath(feedbackId));
    const snapshot = await getDocs(commentsRef);
    return snapshot.size;
  }
}

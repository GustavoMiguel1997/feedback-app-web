/**
 * Firebase Implementation of FeedbackRepository
 *
 * This is the ONLY file in the application that should import Firebase SDK.
 * It implements the domain repository interface using Firebase Firestore.
 *
 * Benefits:
 * - Firebase is isolated in infrastructure layer
 * - Easy to replace with another backend (REST API, GraphQL, etc.)
 * - Business logic remains independent of infrastructure
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';

import {
  CreateFeedbackDTO,
  Feedback,
  FeedbackCategory,
  FeedbackStatus,
  FeedbackWithUpvote,
} from '@/domain/models/Feedback';
import { FeedbackRepository } from '@/domain/repositories/FeedbackRepository';
import { db } from '@/firebase';

/**
 * Firebase document structure
 */
interface FirebaseFeedbackDoc {
  authorId: string;
  title: string;
  category: FeedbackCategory;
  status: FeedbackStatus;
  detail: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  upvoteCount: number;
}

export class FirebaseFeedbackRepository implements FeedbackRepository {
  private collectionName = 'feedbacks';

  /**
   * Convert Firebase Timestamp to JavaScript Date
   */
  private fromFirebaseDoc(id: string, doc: FirebaseFeedbackDoc): Feedback {
    return {
      id,
      authorId: doc.authorId,
      title: doc.title,
      category: doc.category,
      status: doc.status,
      detail: doc.detail,
      createdAt: doc.createdAt.toDate(),
      updatedAt: doc.updatedAt.toDate(),
      upvoteCount: doc.upvoteCount,
    };
  }

  /**
   * Convert domain Feedback to Firebase document
   */
  private toFirebaseDoc(
    feedback: Partial<Feedback>,
  ): Partial<FirebaseFeedbackDoc> {
    const doc: Partial<FirebaseFeedbackDoc> = {};

    if (feedback.authorId) doc.authorId = feedback.authorId;
    if (feedback.title) doc.title = feedback.title;
    if (feedback.category) doc.category = feedback.category;
    if (feedback.status) doc.status = feedback.status;
    if (feedback.detail) doc.detail = feedback.detail;
    if (feedback.upvoteCount !== undefined)
      doc.upvoteCount = feedback.upvoteCount;
    if (feedback.createdAt)
      doc.createdAt = Timestamp.fromDate(feedback.createdAt);
    if (feedback.updatedAt)
      doc.updatedAt = Timestamp.fromDate(feedback.updatedAt);

    return doc;
  }

  async getAll(): Promise<Feedback[]> {
    const feedbacksRef = collection(db, this.collectionName);
    const q = query(feedbacksRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map((doc) =>
      this.fromFirebaseDoc(doc.id, doc.data() as FirebaseFeedbackDoc),
    );
  }

  async getAllWithUserUpvote(userId: string): Promise<FeedbackWithUpvote[]> {
    const feedbacks = await this.getAll();

    // Fetch all upvotes in parallel (optimized to avoid N+1 queries)
    const upvotePromises = feedbacks.map((feedback) => {
      if (!feedback.id) throw new Error('Feedback ID is required');
      return getDoc(
        doc(db, this.collectionName, feedback.id, 'upvotes', userId),
      );
    });

    const upvoteSnapshots = await Promise.all(upvotePromises);

    // Map upvotes to feedbacks
    return feedbacks.map((feedback, index) => ({
      ...feedback,
      userHasUpvoted: upvoteSnapshots[index].exists(),
    }));
  }

  async getById(id: string): Promise<Feedback | null> {
    const docRef = doc(db, this.collectionName, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return null;
    }

    return this.fromFirebaseDoc(
      docSnap.id,
      docSnap.data() as FirebaseFeedbackDoc,
    );
  }

  async create(data: CreateFeedbackDTO): Promise<Feedback> {
    const now = new Date();
    const newFeedback: Omit<Feedback, 'id'> = {
      ...data,
      status: FeedbackStatus.SUGGESTION,
      upvoteCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    const docRef = doc(collection(db, this.collectionName));
    await setDoc(docRef, this.toFirebaseDoc(newFeedback));

    return {
      ...newFeedback,
      id: docRef.id,
    };
  }

  async update(id: string, data: Partial<Feedback>): Promise<void> {
    const docRef = doc(db, this.collectionName, id);
    const updateData = this.toFirebaseDoc({
      ...data,
      updatedAt: new Date(),
    });

    await updateDoc(docRef, updateData);
  }

  async delete(id: string): Promise<void> {
    const docRef = doc(db, this.collectionName, id);
    await deleteDoc(docRef);
  }

  async toggleUpvote(feedbackId: string, userId: string): Promise<void> {
    const feedbackRef = doc(db, this.collectionName, feedbackId);
    const upvoteRef = doc(
      db,
      this.collectionName,
      feedbackId,
      'upvotes',
      userId,
    );

    await runTransaction(db, async (transaction) => {
      const feedbackDoc = await transaction.get(feedbackRef);

      if (!feedbackDoc.exists()) {
        throw new Error('Feedback não encontrado!');
      }

      const upvoteDoc = await transaction.get(upvoteRef);
      const data = feedbackDoc.data() as FirebaseFeedbackDoc;

      if (!upvoteDoc.exists()) {
        // Add upvote
        transaction.set(upvoteRef, { createdAt: serverTimestamp() });

        const currentCount = data.upvoteCount || 0;
        transaction.update(feedbackRef, { upvoteCount: currentCount + 1 });
      } else {
        // Remove upvote
        transaction.delete(upvoteRef);

        const currentCount = data.upvoteCount || 0;
        transaction.update(feedbackRef, {
          upvoteCount: Math.max(currentCount - 1, 0),
        });
      }
    });
  }
}

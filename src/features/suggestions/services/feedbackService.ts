import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '@/firebase';
import { TFeedback } from '@/types/feedback';

interface FeedbackWithId extends TFeedback {
  id: string;
  userHasUpvoted?: boolean;
}

export async function getFeedbacks(): Promise<FeedbackWithId[]> {
  const feedbacksRef = collection(db, 'feedbacks');
  const q = query(feedbacksRef, orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);

  const feedbacks: FeedbackWithId[] = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as TFeedback),
  }));

  return feedbacks;
}

export async function getFeedbacksWithUserUpvote(
  currentUserId: string,
): Promise<FeedbackWithId[]> {
  const feedbacksRef = collection(db, 'feedbacks');
  const q = query(feedbacksRef, orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);

  const feedbacks: FeedbackWithId[] = await Promise.all(
    querySnapshot.docs.map(async (docSnap) => {
      const feedbackData = docSnap.data() as TFeedback;

      const upvoteRef = doc(
        db,
        `feedbacks/${docSnap.id}/upvotes/${currentUserId}`,
      );
      const upvoteSnap = await getDoc(upvoteRef);
      const userHasUpvoted = upvoteSnap.exists();

      return {
        id: docSnap.id,
        ...feedbackData,
        userHasUpvoted,
      };
    }),
  );

  return feedbacks;
}

export async function toggleUpvote(feedbackId: string, userId: string) {
  const feedbackRef = doc(db, 'feedbacks', feedbackId);
  const upvoteRef = doc(db, 'feedbacks', feedbackId, 'upvotes', userId);

  try {
    await runTransaction(db, async (transaction) => {
      const feedbackDoc = await transaction.get(feedbackRef);

      if (!feedbackDoc.exists()) {
        throw new Error('Feedback não encontrado!');
      }

      const upvoteDoc = await transaction.get(upvoteRef);
      const data = feedbackDoc.data() as TFeedback;

      if (!upvoteDoc.exists()) {
        transaction.set(upvoteRef, { createdAt: serverTimestamp() });

        const currentCount = data.upvoteCount || 0;

        transaction.update(feedbackRef, { upvoteCount: currentCount + 1 });
        return;
      }

      transaction.delete(upvoteRef);

      const currentCount = data.upvoteCount || 0;

      transaction.update(feedbackRef, {
        upvoteCount: Math.max(currentCount - 1, 0),
      });
    });

    console.log('Upvote atualizado com sucesso!');
  } catch (error) {
    console.error('Erro ao atualizar upvote:', error);
    throw error;
  }
}

import { collection, doc, setDoc, Timestamp } from 'firebase/firestore';

import { db } from '@/firebase';

import { EFeedBackStatus, TFeedback } from '../../../types/feedback';

export async function createFeedback(
  feedback: Omit<TFeedback, 'status' | 'createdAt' | 'updatedAt'>,
) {
  const newFeedback: TFeedback = {
    ...feedback,
    status: EFeedBackStatus.SUGGESTION,
    upvoteCount: 0,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  };
  const docRef = doc(collection(db, 'feedbacks'));
  await setDoc(docRef, newFeedback);
}

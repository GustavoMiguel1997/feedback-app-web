import { collection, doc, setDoc } from 'firebase/firestore';

import { db } from '@/firebase';

import { EFeedBackStatus, TFeedback } from '../types/feedback';

export async function createFeedback(feedback: Omit<TFeedback, 'status'>) {
  const newFeedback: TFeedback = {
    ...feedback,
    status: EFeedBackStatus.SUGGESTION,
  };
  const docRef = doc(collection(db, 'feedbacks'));
  await setDoc(docRef, newFeedback);
}

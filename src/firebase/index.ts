import { initializeApp, FirebaseOptions } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig: FirebaseOptions = {
  apiKey: 'AIzaSyDj3OvPXrcErVisWP327h_SHm99plokUcg',
  authDomain: 'feedback-app-8c27c.firebaseapp.com',
  projectId: 'feedback-app-8c27c',
  storageBucket: 'feedback-app-8c27c.firebasestorage.app',
  messagingSenderId: '742735469707',
  appId: '1:742735469707:web:336e36f79677a2bb86488e',
};

const firebaseApp = initializeApp(firebaseConfig);
export const db = getFirestore(firebaseApp);
export default firebaseApp;

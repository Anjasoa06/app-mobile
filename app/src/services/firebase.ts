import { initializeApp } from 'firebase/app';
import { getAuth, signOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBO5VQO2Z6xH4W8iP5DXrVdzJt3s0g-lXE',
  authDomain: 'ifocus-c3ad3.firebaseapp.com',
  projectId: 'ifocus-c3ad3',
  storageBucket: 'ifocus-c3ad3.firebasestorage.app',
  messagingSenderId: '832922121677',
  appId: '1:832922121677:web:6e16e3deee9b9790640084',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export async function deconnecter(): Promise<void> {
  await signOut(auth);
}

export default app;

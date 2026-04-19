import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  serverTimestamp,
  getDocFromServer
} from 'firebase/firestore';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { db, auth } from '../firebase';
import { 
  UserProfile, 
  ChildProfile, 
  GameSession, 
  Reward, 
  OperationType, 
  FirestoreErrorInfo 
} from '../types';

const provider = new GoogleAuthProvider();

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    
    // Check if user profile exists
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    if (!userDoc.exists()) {
      const newUser: UserProfile = {
        uid: user.uid,
        email: user.email || '',
        displayName: user.displayName || '',
        role: 'parent',
        createdAt: serverTimestamp(),
        subscriptionStatus: 'free'
      };
      await setDoc(doc(db, 'users', user.uid), newUser);
    }
    return user;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

export const logout = () => signOut(auth);

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    return userDoc.exists() ? (userDoc.data() as UserProfile) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${uid}`);
    return null;
  }
};

export const createChildProfile = async (child: Omit<ChildProfile, 'id' | 'totalPoints' | 'totalStars' | 'totalCoins' | 'level'>) => {
  try {
    const childRef = doc(collection(db, 'children'));
    const newChild: ChildProfile = {
      ...child,
      id: childRef.id,
      totalPoints: 0,
      totalStars: 0,
      totalCoins: 0,
      level: 1
    };
    await setDoc(childRef, newChild);
    return newChild;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'children');
  }
};

export const getChildren = (parentId: string, callback: (children: ChildProfile[]) => void) => {
  const q = query(collection(db, 'children'), where('parentId', '==', parentId));
  return onSnapshot(q, (snapshot) => {
    const children = snapshot.docs.map(doc => doc.data() as ChildProfile);
    callback(children);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, 'children');
  });
};

export const saveGameSession = async (session: Omit<GameSession, 'id' | 'timestamp'>) => {
  try {
    const sessionRef = doc(collection(db, `children/${session.childId}/sessions`));
    const newSession: GameSession = {
      ...session,
      id: sessionRef.id,
      timestamp: serverTimestamp()
    };
    await setDoc(sessionRef, newSession);
    
    // Update child stats
    const childRef = doc(db, 'children', session.childId);
    const childDoc = await getDoc(childRef);
    if (childDoc.exists()) {
      const childData = childDoc.data() as ChildProfile;
      await setDoc(childRef, {
        ...childData,
        totalPoints: childData.totalPoints + session.score,
        totalStars: childData.totalStars + Math.floor(session.score / 10),
        totalCoins: childData.totalCoins + Math.floor(session.score / 5),
        level: Math.floor((childData.totalPoints + session.score) / 100) + 1
      }, { merge: true });
    }
    
    return newSession;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `children/${session.childId}/sessions`);
  }
};

export const testConnection = async () => {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
};

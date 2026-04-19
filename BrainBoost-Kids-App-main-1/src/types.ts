export type UserRole = 'parent' | 'teacher' | 'admin';
export type SubscriptionStatus = 'free' | 'premium';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: any; // Timestamp
  subscriptionStatus: SubscriptionStatus;
}

export interface ChildProfile {
  id: string;
  parentId: string;
  name: string;
  age: number;
  avatar: string;
  totalPoints: number;
  totalStars: number;
  totalCoins: number;
  level: number;
}

export interface GameSession {
  id: string;
  childId: string;
  gameType: 'addition' | 'subtraction' | 'multiplication';
  score: number;
  accuracy: number;
  correctAnswers: number;
  totalQuestions: number;
  difficulty: number;
  timestamp: any; // Timestamp
}

export interface Reward {
  id: string;
  childId: string;
  type: 'badge' | 'item';
  name: string;
  icon: string;
  earnedAt: any; // Timestamp
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  };
}

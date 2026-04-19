import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase';
import { getUserProfile, loginWithGoogle, logout, testConnection } from './services/firebaseService';
import { UserProfile, ChildProfile } from './types';
import LandingPage from './components/LandingPage';
import Onboarding from './components/Onboarding';
import Game from './components/Game';
import ParentDashboard from './components/ParentDashboard';
import SchoolDashboard from './components/SchoolDashboard';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, User as UserIcon, BookOpen, Trophy, Settings, LayoutDashboard } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'landing' | 'dashboard' | 'game' | 'onboarding' | 'school'>('landing');
  const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(null);

  useEffect(() => {
    testConnection();
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const userProfile = await getUserProfile(currentUser.uid);
        setProfile(userProfile);
        if (userProfile?.role === 'teacher') {
          setView('school');
        } else {
          setView('dashboard');
        }
      } else {
        setProfile(null);
        setView('landing');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  const handleStartGame = (child: ChildProfile) => {
    setSelectedChild(child);
    setView('game');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LandingPage onStart={handleLogin} />
          </motion.div>
        )}

        {view === 'dashboard' && profile && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-4xl mx-auto p-4 md:p-8"
          >
            <header className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
                  <BookOpen className="w-8 h-8" />
                  BrainBoost Kids
                </h1>
                <p className="text-slate-500">Welcome back, {profile.displayName}!</p>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setView('onboarding')}
                  className="bg-green-500 text-white px-4 py-2 rounded-full font-bold hover:bg-green-600 transition-colors shadow-lg"
                >
                  + Add Child
                </button>
                <button 
                  onClick={logout}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <LogOut className="w-6 h-6" />
                </button>
              </div>
            </header>

            <ParentDashboard 
              profile={profile} 
              onStartGame={handleStartGame}
            />
          </motion.div>
        )}

        {view === 'school' && profile && (
          <motion.div
            key="school"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <SchoolDashboard />
          </motion.div>
        )}

        {view === 'onboarding' && profile && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-md mx-auto p-8"
          >
            <Onboarding 
              userId={profile.uid} 
              onComplete={() => setView('dashboard')} 
              onCancel={() => setView('dashboard')}
            />
          </motion.div>
        )}

        {view === 'game' && selectedChild && (
          <motion.div
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white"
          >
            <Game 
              child={selectedChild} 
              onClose={() => setView('dashboard')} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

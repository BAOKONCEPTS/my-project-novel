import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { getChildren } from '../services/firebaseService';
import { UserProfile, ChildProfile } from '../types';
import { Star, Trophy, Coins, Play, ChevronRight, TrendingUp, Target, Clock, Brain, Users } from 'lucide-react';

interface ParentDashboardProps {
  profile: UserProfile;
  onStartGame: (child: ChildProfile) => void;
}

export default function ParentDashboard({ profile, onStartGame }: ParentDashboardProps) {
  const [children, setChildren] = useState<ChildProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = getChildren(profile.uid, (data) => {
      setChildren(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [profile.uid]);

  if (loading) {
    return <div className="text-center py-12 text-slate-400">Loading children...</div>;
  }

  if (children.length === 0) {
    return (
      <div className="bg-white p-12 rounded-3xl text-center border-4 border-dashed border-slate-200">
        <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Users className="w-10 h-10 text-slate-400" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">No children profiles yet</h3>
        <p className="text-slate-500 mb-8">Add your first child to start their math adventure!</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Points", value: children.reduce((acc, c) => acc + c.totalPoints, 0), icon: <Trophy className="text-yellow-500" />, color: "bg-yellow-50" },
          { label: "Total Stars", value: children.reduce((acc, c) => acc + c.totalStars, 0), icon: <Star className="text-blue-500" />, color: "bg-blue-50" },
          { label: "Total Coins", value: children.reduce((acc, c) => acc + c.totalCoins, 0), icon: <Coins className="text-green-500" />, color: "bg-green-50" }
        ].map((stat, i) => (
          <div key={i} className={`${stat.color} p-6 rounded-3xl flex items-center gap-4 border border-white shadow-sm`}>
            <div className="bg-white p-3 rounded-2xl shadow-sm">{stat.icon}</div>
            <div>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Children List */}
      <div className="space-y-6">
        <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
          <ChevronRight className="w-6 h-6 text-blue-500" />
          Your Learners
        </h2>
        <div className="grid grid-cols-1 gap-6">
          {children.map((child) => (
            <motion.div
              key={child.id}
              whileHover={{ y: -4 }}
              className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex flex-col md:flex-row items-center gap-8"
            >
              <div className="relative">
                <img 
                  src={child.avatar} 
                  alt={child.name} 
                  className="w-24 h-24 rounded-3xl object-cover border-4 border-blue-100 shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-black text-lg border-4 border-white">
                  {child.level}
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-black text-slate-900 mb-2">{child.name}</h3>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <span className="bg-slate-100 px-3 py-1 rounded-full text-sm font-bold text-slate-600">Age: {child.age}</span>
                  <span className="bg-yellow-100 px-3 py-1 rounded-full text-sm font-bold text-yellow-700 flex items-center gap-1">
                    <Trophy className="w-4 h-4" /> {child.totalPoints} pts
                  </span>
                  <span className="bg-blue-100 px-3 py-1 rounded-full text-sm font-bold text-blue-700 flex items-center gap-1">
                    <Star className="w-4 h-4" /> {child.totalStars} stars
                  </span>
                </div>
              </div>

              <div className="flex gap-4 w-full md:w-auto">
                <button
                  onClick={() => onStartGame(child)}
                  className="flex-1 md:flex-none bg-blue-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2"
                >
                  <Play className="w-6 h-6 fill-current" /> Play Now
                </button>
                <button className="p-4 rounded-2xl bg-slate-100 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                  <TrendingUp className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Insights */}
      <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <h3 className="text-2xl font-black mb-6 flex items-center gap-2">
            <Brain className="w-8 h-8 text-yellow-400" />
            Weekly Learning Insight
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-6 h-6 text-green-400" />
                <span className="font-bold uppercase tracking-wider text-sm opacity-80">Strongest Topic</span>
              </div>
              <p className="text-xl font-bold">Simple Addition (1-10)</p>
              <p className="text-sm opacity-60 mt-1">94% Accuracy rate</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-orange-400" />
                <span className="font-bold uppercase tracking-wider text-sm opacity-80">Focus Area</span>
              </div>
              <p className="text-xl font-bold">Carry-over Addition</p>
              <p className="text-sm opacity-60 mt-1">Needs more practice</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const UsersIcon = ({ className }: { className?: string }) => <Users className={className} />;

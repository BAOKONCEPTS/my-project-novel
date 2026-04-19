import React, { useState } from 'react';
import { motion } from 'motion/react';
import { createChildProfile } from '../services/firebaseService';
import { User, Baby, Sparkles, ArrowRight, X } from 'lucide-react';

interface OnboardingProps {
  userId: string;
  onComplete: () => void;
  onCancel: () => void;
}

export default function Onboarding({ userId, onComplete, onCancel }: OnboardingProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState(5);
  const [avatar, setAvatar] = useState('https://picsum.photos/seed/avatar1/200/200');
  const [loading, setLoading] = useState(false);

  const avatars = [
    'https://picsum.photos/seed/avatar1/200/200',
    'https://picsum.photos/seed/avatar2/200/200',
    'https://picsum.photos/seed/avatar3/200/200',
    'https://picsum.photos/seed/avatar4/200/200',
    'https://picsum.photos/seed/avatar5/200/200',
    'https://picsum.photos/seed/avatar6/200/200',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    setLoading(true);
    try {
      await createChildProfile({
        parentId: userId,
        name,
        age,
        avatar,
      });
      onComplete();
    } catch (error) {
      console.error('Failed to create child profile', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 relative">
      <button 
        onClick={onCancel}
        className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="text-center mb-8">
        <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Baby className="w-10 h-10 text-blue-600" />
        </div>
        <h2 className="text-3xl font-black text-slate-900">Add a Child</h2>
        <p className="text-slate-500">Create a profile for your little learner.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Child's Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex"
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-blue-500 focus:outline-none transition-colors text-lg font-medium"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Age</label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="3"
              max="15"
              value={age}
              onChange={(e) => setAge(parseInt(e.target.value))}
              className="flex-1 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="bg-blue-600 text-white px-4 py-1 rounded-full font-bold text-lg w-12 text-center">{age}</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Choose an Avatar</label>
          <div className="grid grid-cols-3 gap-4">
            {avatars.map((url, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setAvatar(url)}
                className={`relative rounded-2xl overflow-hidden border-4 transition-all ${avatar === url ? 'border-blue-500 scale-110 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={url} alt={`Avatar ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                {avatar === url && (
                  <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                    <Sparkles className="text-white w-8 h-8" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-4 rounded-2xl text-xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? 'Creating...' : (
            <>
              Create Profile <ArrowRight className="w-6 h-6" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChildProfile, GameSession } from '../types';
import { saveGameSession } from '../services/firebaseService';
import { getMathExplanation } from '../services/aiService';
import { X, Star, Trophy, Zap, Heart, CheckCircle2, AlertCircle, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface GameProps {
  child: ChildProfile;
  onClose: () => void;
}

interface Question {
  num1: number;
  num2: number;
  answer: number;
  options: number[];
}

export default function Game({ child, onClose }: GameProps) {
  const [difficulty, setDifficulty] = useState(1);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lives, setLives] = useState(3);
  const [question, setQuestion] = useState<Question | null>(null);
  const [answered, setAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong', text: string, explanation?: string } | null>(null);
  const [isExplaining, setIsExplaining] = useState(false);

  const generateQuestion = useCallback(() => {
    const max = difficulty * 10;
    const num1 = Math.floor(Math.random() * max) + 1;
    const num2 = Math.floor(Math.random() * max) + 1;
    const answer = num1 + num2;
    
    const options = new Set<number>();
    options.add(answer);
    while (options.size < 4) {
      const offset = Math.floor(Math.random() * 10) - 5;
      const option = Math.max(1, answer + offset);
      options.add(option);
    }
    
    setQuestion({
      num1,
      num2,
      answer,
      options: Array.from(options).sort(() => Math.random() - 0.5)
    });
    setAnswered(false);
    setSelectedOption(null);
    setFeedback(null);
  }, [difficulty]);

  useEffect(() => {
    generateQuestion();
  }, [generateQuestion]);

  const speak = (text: string) => {
    if (!soundEnabled) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.2;
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  };

  const handleAnswer = (option: number) => {
    if (answered || gameOver) return;
    
    setSelectedOption(option);
    setAnswered(true);
    setTotalQuestions(prev => prev + 1);

    if (option === question?.answer) {
      setScore(prev => prev + (10 * (streak + 1)));
      setStreak(prev => prev + 1);
      setCorrectCount(prev => prev + 1);
      setFeedback({ type: 'correct', text: ['Awesome!', 'Great Job!', 'You are a Genius!', 'Fantastic!'][Math.floor(Math.random() * 4)] });
      speak('Correct! Great job!');
      
      // Adaptive difficulty
      if (streak > 0 && streak % 5 === 0) {
        setDifficulty(prev => Math.min(prev + 1, 10));
      }
      
      setTimeout(() => {
        generateQuestion();
      }, 1500);
    } else {
      setLives(prev => prev - 1);
      setStreak(0);
      setFeedback({ type: 'wrong', text: 'Oops! Try again next time.' });
      speak('Not quite. Keep trying!');
      
      if (question) {
        setIsExplaining(true);
        getMathExplanation(question.num1, question.num2, option).then(explanation => {
          setFeedback(prev => prev ? { ...prev, explanation } : null);
          setIsExplaining(false);
          if (explanation) speak(explanation);
        });
      }

      if (lives <= 1) {
        setTimeout(() => handleGameOver(), 4000);
      } else {
        setTimeout(() => generateQuestion(), 5000);
      }
    }
  };

  const handleGameOver = async () => {
    setGameOver(true);
    const accuracy = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;
    await saveGameSession({
      childId: child.id,
      gameType: 'addition',
      score,
      accuracy,
      correctAnswers: correctCount,
      totalQuestions: totalQuestions + 1, // Include current
      difficulty
    });
  };

  if (gameOver) {
    return (
      <div className="min-h-screen bg-blue-600 flex items-center justify-center p-6 text-white text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white text-slate-900 p-10 rounded-3xl shadow-2xl max-w-md w-full"
        >
          <Trophy className="w-24 h-24 text-yellow-500 mx-auto mb-6" />
          <h2 className="text-4xl font-black mb-2">Game Over!</h2>
          <p className="text-xl text-slate-500 mb-8">You did an amazing job, {child.name}!</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-blue-50 p-4 rounded-2xl">
              <p className="text-sm font-bold text-blue-600 uppercase">Score</p>
              <p className="text-3xl font-black">{score}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-2xl">
              <p className="text-sm font-bold text-green-600 uppercase">Accuracy</p>
              <p className="text-3xl font-black">{Math.round((correctCount / totalQuestions) * 100)}%</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl text-xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
          >
            Back to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col">
      {/* HUD */}
      <header className="p-6 flex justify-between items-center bg-white shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
            <X className="w-8 h-8" />
          </button>
          <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full">
            <Star className="w-6 h-6 text-yellow-500 fill-current" />
            <span className="font-black text-xl text-yellow-700">{score}</span>
          </div>
        </div>

        <div className="flex gap-2">
          {[...Array(3)].map((_, i) => (
            <Heart 
              key={i} 
              className={`w-8 h-8 ${i < lives ? 'text-red-500 fill-current' : 'text-slate-200'}`} 
            />
          ))}
        </div>

        <button 
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-2 text-slate-400 hover:text-blue-500 transition-colors"
        >
          {soundEnabled ? <Volume2 className="w-8 h-8" /> : <VolumeX className="w-8 h-8" />}
        </button>
      </header>

      {/* Game Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-10 left-10 opacity-10 rotate-12"><Zap className="w-24 h-24 text-blue-500" /></div>
        <div className="absolute bottom-10 right-10 opacity-10 -rotate-12"><Trophy className="w-32 h-32 text-yellow-500" /></div>

        <AnimatePresence mode="wait">
          {question && (
            <motion.div
              key={`${question.num1}-${question.num2}`}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className="text-center w-full max-w-2xl"
            >
              {/* Question Card */}
              <div className="bg-white p-12 rounded-3xl shadow-2xl mb-12 border-4 border-blue-100 relative">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-widest">
                  Level {difficulty}
                </div>
                
                <div className="flex items-center justify-center gap-8 text-7xl md:text-9xl font-black text-slate-800">
                  <span>{question.num1}</span>
                  <span className="text-blue-500">+</span>
                  <span>{question.num2}</span>
                  <span className="text-slate-300">=</span>
                  <span className="text-blue-600">?</span>
                </div>
              </div>

              {/* Options Grid */}
              <div className="grid grid-cols-2 gap-6">
                {question.options.map((option, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAnswer(option)}
                    disabled={answered}
                    className={`
                      py-8 rounded-3xl text-4xl font-black transition-all shadow-xl
                      ${answered && option === question.answer ? 'bg-green-500 text-white shadow-green-200' : ''}
                      ${answered && selectedOption === option && option !== question.answer ? 'bg-red-500 text-white shadow-red-200' : ''}
                      ${!answered ? 'bg-white text-slate-800 hover:bg-blue-50 border-4 border-transparent hover:border-blue-200' : ''}
                      ${answered && option !== question.answer && selectedOption !== option ? 'opacity-50 bg-slate-100' : ''}
                    `}
                  >
                    {option}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Feedback Overlay */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className={`fixed bottom-12 left-6 right-6 p-6 rounded-3xl flex flex-col items-center gap-3 shadow-2xl z-50 ${feedback.type === 'correct' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}
            >
              <div className="flex items-center gap-3">
                {feedback.type === 'correct' ? <CheckCircle2 className="w-8 h-8" /> : <AlertCircle className="w-8 h-8" />}
                <span className="text-2xl font-black">{feedback.text}</span>
              </div>
              {feedback.explanation && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 text-center bg-white/20 p-4 rounded-2xl backdrop-blur-sm"
                >
                  <p className="text-lg font-bold flex items-center justify-center gap-2">
                    <Sparkles className="w-5 h-5" /> AI Tutor: {feedback.explanation}
                  </p>
                </motion.div>
              )}
              {isExplaining && (
                <div className="flex items-center gap-2 mt-2 opacity-70">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  <span className="text-sm font-bold">AI Tutor is thinking...</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Streak Counter */}
        {streak > 1 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-32 right-10 bg-orange-500 text-white p-4 rounded-2xl shadow-xl flex flex-col items-center"
          >
            <Zap className="w-8 h-8 fill-current mb-1" />
            <span className="text-2xl font-black">{streak}x</span>
            <span className="text-xs font-bold uppercase">Combo!</span>
          </motion.div>
        )}
      </main>
    </div>
  );
}

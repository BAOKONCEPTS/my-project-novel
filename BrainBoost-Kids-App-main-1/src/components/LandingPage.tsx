import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Star, Trophy, Users, Zap, Brain, ShieldCheck, ArrowRight, BookOpen } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-6">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 animate-bounce delay-100"><Star className="w-12 h-12" /></div>
          <div className="absolute bottom-20 right-10 animate-bounce delay-300"><Trophy className="w-16 h-16" /></div>
          <div className="absolute top-1/2 left-1/4 animate-pulse"><Brain className="w-20 h-20" /></div>
        </div>
        
        <div className="max-w-4xl text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-blue-500/30 backdrop-blur-md px-4 py-1 rounded-full text-sm font-bold mb-6 tracking-wider uppercase">
              The Future of Math Learning
            </span>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Make Math <span className="text-yellow-400">Fun</span> for Your Kids
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Transform math struggles into exciting adventures. Adaptive games that kids love and parents trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onStart}
                className="bg-yellow-400 text-blue-900 px-10 py-5 rounded-2xl text-xl font-black hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center gap-2"
              >
                Start Free Now <ArrowRight className="w-6 h-6" />
              </button>
              <button className="bg-white/10 backdrop-blur-md border-2 border-white/20 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white/20 transition-all">
                See How It Works
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black text-slate-900 mb-8 leading-tight">
              Why do kids <span className="text-red-500 underline decoration-wavy">struggle</span> with math?
            </h2>
            <ul className="space-y-6">
              {[
                { title: "Boring Methods", desc: "Traditional worksheets fail to capture young imaginations." },
                { title: "Low Focus", desc: "Kids lose interest quickly without instant feedback." },
                { title: "Math Anxiety", desc: "Pressure to perform leads to a fear of numbers." }
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <div className="bg-red-100 p-2 rounded-lg h-fit">
                    <Zap className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-slate-800">{item.title}</h3>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-100 rounded-3xl p-8 aspect-square flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10" />
            <img 
              src="https://picsum.photos/seed/math-kid/800/800" 
              alt="Kid learning" 
              className="rounded-2xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-slate-50 px-6">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4">The BrainBoost Solution</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">We've combined child psychology with game design to create a learning loop that works.</p>
        </div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { icon: <Brain className="w-10 h-10" />, title: "Adaptive Learning", desc: "Difficulty adjusts in real-time to match your child's skill level.", color: "bg-blue-500" },
            { icon: <Trophy className="w-10 h-10" />, title: "Instant Rewards", desc: "Earn stars, coins, and badges for every correct answer.", color: "bg-yellow-500" },
            { icon: <Users className="w-10 h-10" />, title: "Parent Insights", desc: "Detailed reports on progress, accuracy, and weak topics.", color: "bg-green-500" }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow border border-slate-100">
              <div className={`${item.color} text-white p-4 rounded-2xl w-fit mb-6 shadow-lg`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-slate-600">Invest in your child's future today.</p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="border-4 border-slate-100 p-10 rounded-3xl text-center">
            <h3 className="text-2xl font-bold mb-2">Free Plan</h3>
            <div className="text-5xl font-black mb-6">₦0<span className="text-xl text-slate-400">/mo</span></div>
            <ul className="text-left space-y-4 mb-10">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-500" /> 3 Games Daily</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-500" /> Basic Addition</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-500" /> Standard Reports</li>
            </ul>
            <button onClick={onStart} className="w-full py-4 rounded-2xl border-2 border-slate-200 font-bold hover:bg-slate-50 transition-colors">Get Started</button>
          </div>
          <div className="border-4 border-blue-500 p-10 rounded-3xl text-center relative bg-blue-50/30">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-blue-500 text-white px-6 py-1 rounded-full text-sm font-bold uppercase tracking-widest">Most Popular</div>
            <h3 className="text-2xl font-bold mb-2">Premium Plan</h3>
            <div className="text-5xl font-black mb-6">₦2,500<span className="text-xl text-slate-400">/mo</span></div>
            <ul className="text-left space-y-4 mb-10">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Unlimited Games</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-500" /> All Math Topics</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Advanced AI Tutor</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Weekly Video Reports</li>
            </ul>
            <button onClick={onStart} className="w-full py-4 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors shadow-xl shadow-blue-200">Go Premium</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-2xl font-black">
            <BookOpen className="w-8 h-8 text-blue-400" />
            BrainBoost Kids
          </div>
          <div className="flex gap-8 text-slate-400 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-slate-500">© 2026 BrainBoost Kids. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

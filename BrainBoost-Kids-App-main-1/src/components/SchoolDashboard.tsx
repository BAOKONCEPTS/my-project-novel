import React from 'react';
import { motion } from 'motion/react';
import { Users, BookOpen, BarChart3, Settings, Plus, Search, Filter, MoreVertical, GraduationCap, School } from 'lucide-react';

export default function SchoolDashboard() {
  return (
    <div className="max-w-6xl mx-auto p-8">
      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg">
            <School className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 leading-tight">Greenwood Academy</h1>
            <p className="text-slate-500 font-medium">School Administrator Dashboard</p>
          </div>
        </div>
        <div className="flex gap-4">
          <button className="bg-slate-100 text-slate-600 px-6 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center gap-2">
            <Settings className="w-5 h-5" /> Settings
          </button>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-2">
            <Plus className="w-5 h-5" /> New Class
          </button>
        </div>
      </header>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: "Total Students", value: "452", icon: <Users className="text-blue-500" /> },
          { label: "Active Classes", value: "18", icon: <GraduationCap className="text-purple-500" /> },
          { label: "Avg. Accuracy", value: "82%", icon: <BarChart3 className="text-green-500" /> },
          { label: "Premium Seats", value: "400/500", icon: <BookOpen className="text-yellow-500" /> }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
            <div className="bg-slate-50 p-3 rounded-2xl w-fit mb-4">{stat.icon}</div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-3xl font-black text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Class Management Table */}
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-2xl font-black text-slate-900">Class Progress</h2>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search classes..." 
                className="pl-12 pr-4 py-3 rounded-xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:outline-none transition-all"
              />
            </div>
            <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-blue-600 transition-colors">
              <Filter className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-400 text-sm font-bold uppercase tracking-widest">
            <tr>
              <th className="px-8 py-4">Class Name</th>
              <th className="px-8 py-4">Teacher</th>
              <th className="px-8 py-4">Students</th>
              <th className="px-8 py-4">Avg. Score</th>
              <th className="px-8 py-4">Status</th>
              <th className="px-8 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { name: "Grade 1-A", teacher: "Mrs. Smith", students: 24, score: 850, status: "Active" },
              { name: "Grade 2-B", teacher: "Mr. Johnson", students: 22, score: 920, status: "Active" },
              { name: "Grade 3-C", teacher: "Ms. Davis", students: 25, score: 780, status: "Needs Attention" },
              { name: "Grade 4-A", teacher: "Mrs. Wilson", students: 20, score: 1050, status: "Active" }
            ].map((cls, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-6 font-bold text-slate-900">{cls.name}</td>
                <td className="px-8 py-6 text-slate-600">{cls.teacher}</td>
                <td className="px-8 py-6 text-slate-600">{cls.students}</td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full" style={{ width: `${(cls.score / 1200) * 100}%` }} />
                    </div>
                    <span className="font-bold text-slate-900">{cls.score}</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${cls.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {cls.status}
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="p-6 bg-slate-50 text-center">
          <button className="text-blue-600 font-bold hover:underline">View All Classes</button>
        </div>
      </div>
    </div>
  );
}

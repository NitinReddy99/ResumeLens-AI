import React from 'react';
import { Users, Award, UserCheck, TrendingUp, BarChart2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function AnalyticsSummary({ screenings, jds }) {
  const totalEvaluated = screenings.length;
  const shortlisted = screenings.filter(s => s.isShortlisted);
  const shortlistRate = totalEvaluated > 0 ? ((shortlisted.length / totalEvaluated) * 100).toFixed(0) : 0;

  const avgScore = totalEvaluated > 0
    ? (screenings.reduce((acc, s) => acc + (s.overallScore || 0), 0) / totalEvaluated).toFixed(1)
    : 0;

  // Skill frequency distribution
  const skillCounts = {};
  screenings.forEach(s => {
    (s.matchedSkills || []).forEach(skill => {
      skillCounts[skill] = (skillCounts[skill] || 0) + 1;
    });
  });

  const chartData = Object.entries(skillCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const COLORS = ['#3b82f6', '#10b981', '#6366f1', '#f59e0b', '#ec4899', '#8b5cf6'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {/* Widget 1: Total Candidates */}
      <div className="glass-panel p-5 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Total Evaluated</p>
          <p className="text-2xl font-extrabold text-white mt-1">{totalEvaluated}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Across all job roles</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
          <Users className="w-6 h-6" />
        </div>
      </div>

      {/* Widget 2: Avg Fit Score */}
      <div className="glass-panel p-5 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Avg Fit Match</p>
          <p className="text-2xl font-extrabold text-emerald-400 mt-1">{avgScore} / 10</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Overall candidate average</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
          <Award className="w-6 h-6" />
        </div>
      </div>

      {/* Widget 3: Shortlist Rate */}
      <div className="glass-panel p-5 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Shortlist Rate</p>
          <p className="text-2xl font-extrabold text-indigo-400 mt-1">{shortlistRate}%</p>
          <p className="text-[10px] text-slate-500 mt-0.5">{shortlisted.length} candidates shortlisted</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
          <UserCheck className="w-6 h-6" />
        </div>
      </div>

      {/* Widget 4: Active Roles */}
      <div className="glass-panel p-5 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Job Roles</p>
          <p className="text-2xl font-extrabold text-amber-400 mt-1">{jds.length}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Active criteria templates</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-amber-600/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
          <BarChart2 className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}

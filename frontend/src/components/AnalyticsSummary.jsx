import React from 'react';
import { Users, Award, UserCheck, BarChart2, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function AnalyticsSummary({ screenings, jds }) {
  const totalEvaluated = screenings.length;
  const shortlisted = screenings.filter(s => s.isShortlisted);
  const shortlistRate = totalEvaluated > 0 ? ((shortlisted.length / totalEvaluated) * 100).toFixed(0) : 0;

  const avgScore = totalEvaluated > 0
    ? (screenings.reduce((acc, s) => acc + (s.overallScore || 0), 0) / totalEvaluated).toFixed(1)
    : 0;

  // Fit categories breakdown
  const strongFits = screenings.filter(s => s.overallScore >= 8.0).length;
  const moderateFits = screenings.filter(s => s.overallScore >= 6.5 && s.overallScore < 8.0).length;
  const potentialFits = screenings.filter(s => s.overallScore < 6.5).length;

  // Skill frequency distribution
  const skillCounts = {};
  screenings.forEach(s => {
    (s.matchedSkills || []).forEach(skill => {
      const formatted = skill.trim();
      if (formatted) {
        skillCounts[formatted] = (skillCounts[formatted] || 0) + 1;
      }
    });
  });

  const chartData = Object.entries(skillCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const BAR_COLORS = ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EC4899', '#6366F1'];

  return (
    <div className="space-y-4 mb-6">
      {/* 4 Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Widget 1: Total Candidates */}
        <div className="glass-panel p-5 flex items-center justify-between border-white/10 hover:border-violet-500/30 transition-all group">
          <div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Talent Evaluated</p>
            <div className="flex items-baseline gap-2 mt-1">
              <p className="text-3xl font-black text-white tracking-tight">{totalEvaluated}</p>
              <span className="text-xs text-slate-400 font-medium">candidates</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
              <Zap className="w-3 h-3 text-violet-400" /> Parsed & LLM Evaluated
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600/20 to-indigo-600/10 border border-violet-500/20 text-violet-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Widget 2: Avg Fit Score */}
        <div className="glass-panel p-5 flex items-center justify-between border-white/10 hover:border-emerald-500/30 transition-all group">
          <div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Average Match Fit</p>
            <div className="flex items-baseline gap-2 mt-1">
              <p className="text-3xl font-black text-emerald-400 tracking-tight">{avgScore}</p>
              <span className="text-xs text-emerald-500 font-bold">/ 10</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-emerald-400" /> Multi-criteria mean score
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600/20 to-teal-600/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Award className="w-6 h-6" />
          </div>
        </div>

        {/* Widget 3: Shortlist Rate */}
        <div className="glass-panel p-5 flex items-center justify-between border-white/10 hover:border-cyan-500/30 transition-all group">
          <div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Shortlist Conversion</p>
            <div className="flex items-baseline gap-2 mt-1">
              <p className="text-3xl font-black text-cyan-400 tracking-tight">{shortlistRate}%</p>
              <span className="text-xs text-slate-400 font-medium">({shortlisted.length} selected)</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
              <UserCheck className="w-3 h-3 text-cyan-400" /> Interview stage qualified
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600/20 to-blue-600/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Widget 4: Active Roles */}
        <div className="glass-panel p-5 flex items-center justify-between border-white/10 hover:border-amber-500/30 transition-all group">
          <div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Active Job Roles</p>
            <div className="flex items-baseline gap-2 mt-1">
              <p className="text-3xl font-black text-amber-400 tracking-tight">{jds.length}</p>
              <span className="text-xs text-slate-400 font-medium">roles defined</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
              <BarChart2 className="w-3 h-3 text-amber-400" /> Active benchmark targets
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-600/20 to-yellow-600/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <BarChart2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Distribution & Skill Density Banner */}
      {totalEvaluated > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Fit Level Distribution Bar */}
          <div className="glass-panel p-4 lg:col-span-2 flex flex-col justify-between border-white/10">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-400" /> Talent Pool Alignment Spectrum
              </h4>
              <span className="text-[11px] text-slate-400">{totalEvaluated} Total Candidates</span>
            </div>

            <div className="space-y-2">
              <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden flex p-0.5 border border-white/5">
                <div 
                  style={{ width: `${(strongFits / totalEvaluated) * 100}%` }} 
                  className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-l-full transition-all duration-500" 
                  title={`Strong Fit: ${strongFits}`}
                />
                <div 
                  style={{ width: `${(moderateFits / totalEvaluated) * 100}%` }} 
                  className="bg-gradient-to-r from-violet-500 to-indigo-500 h-full transition-all duration-500" 
                  title={`Moderate Fit: ${moderateFits}`}
                />
                <div 
                  style={{ width: `${(potentialFits / totalEvaluated) * 100}%` }} 
                  className="bg-gradient-to-r from-amber-500 to-rose-500 h-full rounded-r-full transition-all duration-500" 
                  title={`Potential / Low Fit: ${potentialFits}`}
                />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  <span className="text-slate-300 font-semibold">Strong Fit (8.0+)</span>
                  <span className="text-slate-500">({strongFits})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-violet-400"></span>
                  <span className="text-slate-300 font-semibold">Moderate Fit (6.5-7.9)</span>
                  <span className="text-slate-500">({moderateFits})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span className="text-slate-300 font-semibold">Potential/Review (&lt;6.5)</span>
                  <span className="text-slate-500">({potentialFits})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Top Matched Skills Density Widget */}
          <div className="glass-panel p-4 border-white/10 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Top Claimed Competencies</h4>
              <span className="text-[10px] text-violet-400 font-bold uppercase">Frequency</span>
            </div>
            {chartData.length > 0 ? (
              <div className="h-16 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 9 }} interval={0} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic py-2">No skills evaluated yet.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

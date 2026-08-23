import React, { useState } from 'react';
import { GitCompare, Award, CheckCircle2, XCircle, Brain, Plus, Trash2, Trophy, Zap, ShieldCheck } from 'lucide-react';

export default function CandidateComparison({ screenings, selectedJd }) {
  const [selectedIds, setSelectedIds] = useState(() => {
    return screenings.slice(0, 2).map(s => s.id);
  });

  const handleToggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 1) {
        setSelectedIds(selectedIds.filter(i => i !== id));
      }
    } else {
      if (selectedIds.length < 3) {
        setSelectedIds([...selectedIds, id]);
      }
    }
  };

  const selectedCandidates = screenings.filter(s => selectedIds.includes(s.id));

  // Determine top scorer among selected
  const topCandidate = selectedCandidates.length > 0
    ? [...selectedCandidates].sort((a, b) => (b.overallScore || 0) - (a.overallScore || 0))[0]
    : null;

  return (
    <div className="space-y-6">
      {/* Top Banner & Candidate Selector */}
      <div className="glass-panel p-6 border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white">
            <GitCompare className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-tight">Candidate Battle Arena (Head-to-Head)</h2>
            <p className="text-xs text-slate-400 mt-0.5 font-medium">
              Compare up to 3 candidates side-by-side on technical skills, experience fit, academic background, and skill gaps.
            </p>
          </div>
        </div>

        {/* Candidate Picker Pills */}
        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-white/10">
          <span className="text-xs text-slate-400 font-extrabold self-center mr-2 uppercase tracking-wider">Select Candidates:</span>
          {screenings.map((s) => {
            const isPicked = selectedIds.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => handleToggleSelect(s.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all duration-200 flex items-center gap-2 ${
                  isPicked
                    ? 'bg-gradient-to-r from-violet-600/30 to-indigo-600/30 border-violet-500/50 text-violet-200 ring-1 ring-violet-500/50 shadow-md shadow-violet-950/40'
                    : 'bg-[#090D16] border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                {isPicked && <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />}
                {s.candidateName} <span className="text-violet-400">({s.overallScore?.toFixed(1)})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Head-to-Head Cards */}
      {selectedCandidates.length === 0 ? (
        <div className="glass-panel p-12 text-center text-slate-400 border-white/10">
          <p className="text-xs">Select candidates above to enter the comparison arena.</p>
        </div>
      ) : (
        <div className={`grid grid-cols-1 ${
          selectedCandidates.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
        } gap-6`}>
          {selectedCandidates.map((c) => {
            const isWinner = topCandidate?.id === c.id && selectedCandidates.length > 1;
            const score = c.overallScore || 0;

            return (
              <div
                key={c.id}
                className={`glass-panel p-6 space-y-5 relative transition-all duration-300 border-white/10 ${
                  isWinner ? 'border-emerald-500/50 bg-gradient-to-b from-emerald-500/[0.06] to-transparent shadow-2xl shadow-emerald-950/50' : ''
                }`}
              >
                {isWinner && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 tracking-wider">
                    <Trophy className="w-3.5 h-3.5 text-amber-300" /> Top Recommended Fit
                  </div>
                )}

                {/* Candidate header */}
                <div className="text-center space-y-2 pt-2">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl mx-auto border shadow-lg ${
                    isWinner ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-violet-500/10 text-violet-400 border-violet-500/30'
                  }`}>
                    {c.candidateName ? c.candidateName.charAt(0).toUpperCase() : 'C'}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white">{c.candidateName}</h3>
                    <p className="text-xs text-slate-400">{c.email || 'Applicant'}</p>
                  </div>

                  <div className="pt-2">
                    <span className="px-5 py-2 text-xl font-black rounded-2xl bg-[#090D16] border border-white/10 text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-cyan-300 inline-block shadow-inner">
                      {score.toFixed(1)} / 10
                    </span>
                    <p className="text-xs text-emerald-400 font-extrabold mt-1.5 uppercase tracking-wider">{c.fitLevel}</p>
                  </div>
                </div>

                {/* Sub-Scores Matrix */}
                <div className="space-y-2.5 pt-3 border-t border-white/10 text-xs">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Score Metrics</h4>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400 font-medium">Technical Skills</span>
                    <span className="font-bold text-violet-400">{c.scoreBreakdown?.technicalSkillsScore || 7} / 10</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400 font-medium">Experience Fit</span>
                    <span className="font-bold text-emerald-400">{c.scoreBreakdown?.experienceScore || 7} / 10</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400 font-medium">Education Alignment</span>
                    <span className="font-bold text-cyan-400">{c.scoreBreakdown?.educationScore || 8} / 10</span>
                  </div>
                </div>

                {/* Matched skills */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                    Matched Skills ({c.matchedSkills?.length || 0})
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {c.matchedSkills?.map((s, i) => (
                      <span key={i} className="px-2.5 py-0.5 text-[10px] font-bold bg-emerald-500/10 text-emerald-300 rounded-lg border border-emerald-500/20">
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing skills */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-rose-400">
                    Missing Required ({c.missingRequiredSkills?.length || 0})
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {c.missingRequiredSkills?.length > 0 ? (
                      c.missingRequiredSkills.map((s, i) => (
                        <span key={i} className="px-2.5 py-0.5 text-[10px] font-medium bg-rose-500/10 text-rose-300 rounded-lg border border-rose-500/20">
                          ✕ {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-[10px] text-emerald-400 font-bold">100% skill match!</span>
                    )}
                  </div>
                </div>

                {/* Justification summary */}
                <div className="pt-3 border-t border-white/10">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">Executive Fit Summary</h4>
                  <p className="text-xs text-slate-300 line-clamp-4 leading-relaxed font-sans bg-[#090D16] p-3 rounded-xl border border-white/5">
                    {c.justification}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

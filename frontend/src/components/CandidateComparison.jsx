import React, { useState } from 'react';
import { GitCompare, Award, CheckCircle2, XCircle, Brain, Plus, Trash2, Trophy } from 'lucide-react';

export default function CandidateComparison({ screenings, selectedJd }) {
  const [selectedIds, setSelectedIds] = useState(() => {
    // Default pick top 2 candidates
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
      {/* Top Banner */}
      <div className="glass-panel p-6">
        <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <GitCompare className="w-5 h-5 text-blue-400" />
          Side-by-Side Candidate Head-to-Head Comparison
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Select up to 3 shortlisted candidates to compare their skills, score breakdowns, missing qualifications, and strengths.
        </p>

        {/* Picker buttons */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-800">
          <span className="text-xs text-slate-400 font-semibold self-center mr-2">Select Candidates:</span>
          {screenings.map((s) => {
            const isPicked = selectedIds.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => handleToggleSelect(s.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                  isPicked
                    ? 'bg-blue-600/20 border-blue-500/40 text-blue-300 ring-1 ring-blue-500/50'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {isPicked && <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />}
                {s.candidateName} ({s.overallScore?.toFixed(1)})
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison Grid */}
      {selectedCandidates.length === 0 ? (
        <div className="glass-panel p-12 text-center text-slate-400">
          <p className="text-sm">Please select candidates above to compare.</p>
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
                className={`glass-panel p-6 space-y-5 relative transition-all ${
                  isWinner ? 'ring-2 ring-emerald-500/80 bg-emerald-950/10' : ''
                }`}
              >
                {isWinner && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <Trophy className="w-3 h-3 text-amber-300" /> Top Fit Match
                  </div>
                )}

                {/* Candidate header */}
                <div className="text-center space-y-2 pt-2">
                  <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 font-extrabold text-xl flex items-center justify-center mx-auto">
                    {c.candidateName ? c.candidateName.charAt(0).toUpperCase() : 'C'}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{c.candidateName}</h3>
                    <p className="text-xs text-slate-400">{c.email}</p>
                  </div>

                  <div className="pt-2">
                    <span className="px-4 py-1.5 text-lg font-extrabold rounded-2xl bg-slate-900 border border-slate-800 text-blue-400 inline-block shadow-inner">
                      {score.toFixed(1)} / 10
                    </span>
                    <p className="text-[11px] text-emerald-400 font-semibold mt-1">{c.fitLevel}</p>
                  </div>
                </div>

                {/* Sub-Scores */}
                <div className="space-y-2.5 pt-3 border-t border-slate-800 text-xs">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Score Metrics</h4>
                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400">Technical Skills</span>
                    <span className="font-bold text-white">{c.scoreBreakdown?.technicalSkillsScore || 7} / 10</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400">Experience Fit</span>
                    <span className="font-bold text-white">{c.scoreBreakdown?.experienceScore || 7} / 10</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400">Education Alignment</span>
                    <span className="font-bold text-white">{c.scoreBreakdown?.educationScore || 8} / 10</span>
                  </div>
                </div>

                {/* Matched skills */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    Matched Skills ({c.matchedSkills?.length || 0})
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {c.matchedSkills?.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 text-[10px] font-medium bg-emerald-500/10 text-emerald-300 rounded border border-emerald-500/20">
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing skills */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
                    Missing Required ({c.missingRequiredSkills?.length || 0})
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {c.missingRequiredSkills?.length > 0 ? (
                      c.missingRequiredSkills.map((s, i) => (
                        <span key={i} className="px-2 py-0.5 text-[10px] font-medium bg-rose-500/10 text-rose-300 rounded border border-rose-500/20">
                          ✕ {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-[10px] text-emerald-400">None missing!</span>
                    )}
                  </div>
                </div>

                {/* Justification summary */}
                <div className="pt-3 border-t border-slate-800">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Fit Summary</h4>
                  <p className="text-[11px] text-slate-300 line-clamp-4 leading-relaxed font-sans">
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

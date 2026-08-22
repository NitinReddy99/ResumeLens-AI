import React, { useState } from 'react';
import { Search, Filter, Star, Eye, CheckCircle2, XCircle, AlertTriangle, Sparkles, Check, ChevronRight, UserCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CandidateTable({
  screenings,
  selectedJd,
  onSelectCandidate,
  onToggleShortlist,
  onTriggerBatchScreening,
  loadingScreening
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [fitFilter, setFitFilter] = useState('ALL');
  const [shortlistFilter, setShortlistFilter] = useState('ALL');

  // Filter logic
  const filtered = screenings.filter((s) => {
    const matchesSearch =
      s.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.email && s.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (s.matchedSkills && s.matchedSkills.some(k => k.toLowerCase().includes(searchTerm.toLowerCase())));

    let matchesFit = true;
    if (fitFilter === 'STRONG') matchesFit = s.overallScore >= 8.0;
    else if (fitFilter === 'MODERATE') matchesFit = s.overallScore >= 6.5 && s.overallScore < 8.0;
    else if (fitFilter === 'LOW') matchesFit = s.overallScore < 6.5;

    let matchesShortlist = true;
    if (shortlistFilter === 'SHORTLISTED') matchesShortlist = s.isShortlisted;
    else if (shortlistFilter === 'UNDER_REVIEW') matchesShortlist = !s.isShortlisted;

    return matchesSearch && matchesFit && matchesShortlist;
  });

  const handleShortlistClick = (e, screening) => {
    e.stopPropagation();
    const nextState = !screening.isShortlisted;
    onToggleShortlist(screening.id, nextState);
    if (nextState) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  const getScoreBadgeColor = (score) => {
    if (score >= 8.0) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    if (score >= 6.5) return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
    if (score >= 5.0) return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Active Role Status */}
      <div className="glass-panel p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-white tracking-tight">Candidate Screening Matrix</h2>
            {selectedJd && (
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30">
                Target: {selectedJd.title}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Evaluated against target criteria ({selectedJd?.requiredSkills?.length || 0} Required Skills, Min {selectedJd?.minYearsExperience || 2} Yrs Exp)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onTriggerBatchScreening}
            disabled={!selectedJd || loadingScreening}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${loadingScreening ? 'animate-spin' : ''}`} />
            {loadingScreening ? 'Screening...' : 'Re-Run LLM Screening'}
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search candidate name or skill..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Fit filter */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <span className="px-2 text-slate-500 text-[10px] uppercase font-bold">Fit Score:</span>
            {['ALL', 'STRONG', 'MODERATE', 'LOW'].map((f) => (
              <button
                key={f}
                onClick={() => setFitFilter(f)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  fitFilter === f ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                {f === 'ALL' ? 'All' : f === 'STRONG' ? '8+ Fit' : f === 'MODERATE' ? '6.5-8 Fit' : '< 6.5'}
              </button>
            ))}
          </div>

          {/* Shortlist filter */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <span className="px-2 text-slate-500 text-[10px] uppercase font-bold">Status:</span>
            {['ALL', 'SHORTLISTED', 'UNDER_REVIEW'].map((s) => (
              <button
                key={s}
                onClick={() => setShortlistFilter(s)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  shortlistFilter === s ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                {s === 'ALL' ? 'All' : s === 'SHORTLISTED' ? 'Shortlisted' : 'Under Review'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Candidates List / Matrix Table */}
      {filtered.length === 0 ? (
        <div className="glass-panel p-12 text-center text-slate-400 space-y-3">
          <AlertTriangle className="w-10 h-10 text-amber-500/80 mx-auto" />
          <h3 className="text-base font-semibold text-slate-200">No Candidates Evaluated Yet</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            {!selectedJd
              ? 'Select a target Job Description from "Job Roles" tab first.'
              : 'Click "Re-Run LLM Screening" or "1-Click Demo Seed" in the top bar to run semantic candidate evaluations!'}
          </p>
        </div>
      ) : (
        <div className="glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/90 text-[11px] uppercase font-bold tracking-wider text-slate-400">
                  <th className="py-3.5 px-4">Candidate</th>
                  <th className="py-3.5 px-4 text-center">Match Score (1-10)</th>
                  <th className="py-3.5 px-4">Skills Alignment</th>
                  <th className="py-3.5 px-4">Key Strengths</th>
                  <th className="py-3.5 px-4 text-center">Shortlist</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs">
                {filtered.map((screening) => {
                  const score = screening.overallScore || 0;
                  const isShortlisted = screening.isShortlisted;

                  return (
                    <tr
                      key={screening.id}
                      onClick={() => onSelectCandidate(screening)}
                      className={`hover:bg-slate-900/60 transition-colors cursor-pointer group ${
                        isShortlisted ? 'bg-emerald-950/10' : ''
                      }`}
                    >
                      {/* Candidate info */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs border ${
                            score >= 8.0
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                              : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                          }`}>
                            {screening.candidateName ? screening.candidateName.charAt(0).toUpperCase() : 'C'}
                          </div>
                          <div>
                            <p className="font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                              {screening.candidateName}
                            </p>
                            <p className="text-[11px] text-slate-400">{screening.email || 'Candidate'}</p>
                          </div>
                        </div>
                      </td>

                      {/* Match score pill */}
                      <td className="py-4 px-4 text-center">
                        <div className="inline-flex flex-col items-center">
                          <span className={`px-3 py-1 text-sm font-extrabold rounded-xl border shadow-sm ${getScoreBadgeColor(score)}`}>
                            {score.toFixed(1)} / 10
                          </span>
                          <span className="text-[10px] text-slate-400 mt-1 font-medium">{screening.fitLevel}</span>
                        </div>
                      </td>

                      {/* Matched vs Missing Skills */}
                      <td className="py-4 px-4 max-w-xs">
                        <div className="space-y-1.5">
                          {/* Matched */}
                          <div className="flex flex-wrap gap-1">
                            {screening.matchedSkills && screening.matchedSkills.slice(0, 4).map((skill, idx) => (
                              <span key={idx} className="px-1.5 py-0.5 text-[10px] font-medium bg-emerald-500/10 text-emerald-300 rounded border border-emerald-500/20">
                                ✓ {skill}
                              </span>
                            ))}
                          </div>
                          {/* Missing */}
                          {screening.missingRequiredSkills && screening.missingRequiredSkills.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {screening.missingRequiredSkills.slice(0, 3).map((skill, idx) => (
                                <span key={idx} className="px-1.5 py-0.5 text-[10px] font-medium bg-rose-500/10 text-rose-300 rounded border border-rose-500/20 line-through opacity-80">
                                  ✕ {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Key Strengths summary */}
                      <td className="py-4 px-4 max-w-xs">
                        <p className="text-[11px] text-slate-300 line-clamp-2">
                          {screening.keyStrengths?.[0] || screening.justification}
                        </p>
                      </td>

                      {/* Shortlist Toggle */}
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={(e) => handleShortlistClick(e, screening)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all inline-flex items-center gap-1.5 ${
                            isShortlisted
                              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 shadow-sm shadow-emerald-500/20'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                          }`}
                        >
                          {isShortlisted ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Shortlisted
                            </>
                          ) : (
                            <>
                              <UserCheck className="w-3.5 h-3.5" /> Shortlist
                            </>
                          )}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => onSelectCandidate(screening)}
                          className="px-3 py-1.5 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 rounded-xl text-xs font-semibold transition-all inline-flex items-center gap-1"
                        >
                          AI Report <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

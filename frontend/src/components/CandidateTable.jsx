import React, { useState } from 'react';
import { Search, Filter, Eye, CheckCircle2, AlertTriangle, Sparkles, ChevronRight, UserCheck, Check, X, ShieldCheck } from 'lucide-react';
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
    const candidateName = s.candidateName || 'Candidate';
    const matchesSearch =
      candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
        particleCount: 65,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10B981', '#3B82F6', '#8B5CF6']
      });
    }
  };

  const getScoreBadgeStyle = (score) => {
    if (score >= 8.0) return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 shadow-emerald-950/30';
    if (score >= 6.5) return 'bg-violet-500/10 text-violet-300 border-violet-500/30 shadow-violet-950/30';
    if (score >= 5.0) return 'bg-amber-500/10 text-amber-300 border-amber-500/30 shadow-amber-950/30';
    return 'bg-rose-500/10 text-rose-300 border-rose-500/30 shadow-rose-950/30';
  };

  return (
    <div className="space-y-5">
      {/* Top Banner & Active Role Target */}
      <div className="glass-panel p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-white/10">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-black text-white tracking-tight">Candidate Intelligence Matrix</h2>
            {selectedJd && (
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/30 shadow-inner">
                Target Role: {selectedJd.title}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            Multi-criteria LLM evaluation against {selectedJd?.requiredSkills?.length || 0} required competencies & min {selectedJd?.minYearsExperience || 2} yrs experience
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onTriggerBatchScreening}
            disabled={!selectedJd || loadingScreening}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-violet-600/30 hover:from-violet-500 hover:to-indigo-500 transition-all disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${loadingScreening ? 'animate-spin' : ''}`} />
            {loadingScreening ? 'Evaluating Pool...' : 'Re-Run LLM Screening'}
          </button>
        </div>
      </div>

      {/* Search and Filters Header */}
      <div className="glass-panel p-4 flex flex-col lg:flex-row items-center justify-between gap-4 border-white/10">
        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search candidate name or skill..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-[#090D16] border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Fit Score Filter */}
          <div className="flex items-center bg-[#090D16] p-1 rounded-xl border border-white/10 text-xs">
            <span className="px-2.5 text-slate-500 text-[10px] uppercase font-extrabold tracking-wider">Score:</span>
            {['ALL', 'STRONG', 'MODERATE', 'LOW'].map((f) => (
              <button
                key={f}
                onClick={() => setFitFilter(f)}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  fitFilter === f ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                {f === 'ALL' ? 'All' : f === 'STRONG' ? '8+ Fit' : f === 'MODERATE' ? '6.5-8 Fit' : '< 6.5'}
              </button>
            ))}
          </div>

          {/* Shortlist Filter */}
          <div className="flex items-center bg-[#090D16] p-1 rounded-xl border border-white/10 text-xs">
            <span className="px-2.5 text-slate-500 text-[10px] uppercase font-extrabold tracking-wider">Status:</span>
            {['ALL', 'SHORTLISTED', 'UNDER_REVIEW'].map((s) => (
              <button
                key={s}
                onClick={() => setShortlistFilter(s)}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  shortlistFilter === s ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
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
        <div className="glass-panel p-12 text-center text-slate-400 space-y-3 border-white/10">
          <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto opacity-80" />
          <h3 className="text-base font-bold text-slate-200">No Candidates Evaluated Yet</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            {!selectedJd
              ? 'Select a target Job Description from the "Target JDs" tab.'
              : 'Click "1-Click Demo Seed" in the top bar to instantly pre-populate candidate evaluations!'}
          </p>
        </div>
      ) : (
        <div className="glass-panel overflow-hidden border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#0F1626]/90 text-[11px] uppercase font-extrabold tracking-wider text-slate-400">
                  <th className="py-4 px-5">Candidate Profile</th>
                  <th className="py-4 px-5 text-center">Fit Score (1-10)</th>
                  <th className="py-4 px-5">Extracted Competencies</th>
                  <th className="py-4 px-5">LLM Assessment Insights</th>
                  <th className="py-4 px-5 text-center">Status</th>
                  <th className="py-4 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs">
                {filtered.map((screening) => {
                  const score = screening.overallScore || 0;
                  const isShortlisted = screening.isShortlisted;

                  return (
                    <tr
                      key={screening.id}
                      onClick={() => onSelectCandidate(screening)}
                      className={`hover:bg-white/[0.03] transition-colors cursor-pointer group ${
                        isShortlisted ? 'bg-emerald-500/[0.04]' : ''
                      }`}
                    >
                      {/* Candidate Name & Info */}
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3.5">
                          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm border shadow-md ${
                            score >= 8.0
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                              : 'bg-violet-500/10 text-violet-400 border-violet-500/30'
                          }`}>
                            {screening.candidateName ? screening.candidateName.charAt(0).toUpperCase() : 'C'}
                          </div>
                          <div>
                            <p className="font-bold text-slate-100 group-hover:text-violet-300 transition-colors text-sm">
                              {screening.candidateName}
                            </p>
                            <p className="text-[11px] text-slate-400">{screening.email || 'Applicant'}</p>
                          </div>
                        </div>
                      </td>

                      {/* Match Score Meter */}
                      <td className="py-4 px-5 text-center">
                        <div className="inline-flex flex-col items-center">
                          <span className={`px-3.5 py-1 text-sm font-black rounded-xl border shadow-sm ${getScoreBadgeStyle(score)}`}>
                            {score.toFixed(1)} / 10
                          </span>
                          <span className="text-[10px] text-slate-400 mt-1 font-semibold">{screening.fitLevel}</span>
                        </div>
                      </td>

                      {/* Matched vs Missing Skills Chips */}
                      <td className="py-4 px-5 max-w-xs">
                        <div className="space-y-1.5">
                          {/* Matched */}
                          <div className="flex flex-wrap gap-1">
                            {screening.matchedSkills && screening.matchedSkills.slice(0, 3).map((skill, idx) => (
                              <span key={idx} className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/10 text-emerald-300 rounded-lg border border-emerald-500/20">
                                ✓ {skill}
                              </span>
                            ))}
                          </div>
                          {/* Missing */}
                          {screening.missingRequiredSkills && screening.missingRequiredSkills.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {screening.missingRequiredSkills.slice(0, 2).map((skill, idx) => (
                                <span key={idx} className="px-2 py-0.5 text-[10px] font-medium bg-rose-500/10 text-rose-300 rounded-lg border border-rose-500/20 opacity-80 line-through">
                                  ✕ {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Key Strengths / Summary */}
                      <td className="py-4 px-5 max-w-xs">
                        <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                          {screening.keyStrengths?.[0] || screening.justification}
                        </p>
                      </td>

                      {/* Shortlist Toggle Button */}
                      <td className="py-4 px-5 text-center">
                        <button
                          onClick={(e) => handleShortlistClick(e, screening)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all inline-flex items-center gap-1.5 ${
                            isShortlisted
                              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 shadow-lg shadow-emerald-950/40'
                              : 'bg-[#090D16] border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                          }`}
                        >
                          {isShortlisted ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Shortlisted
                            </>
                          ) : (
                            <>
                              <UserCheck className="w-3.5 h-3.5 text-slate-400" /> Shortlist
                            </>
                          )}
                        </button>
                      </td>

                      {/* Actions Button */}
                      <td className="py-4 px-5 text-right">
                        <button
                          onClick={() => onSelectCandidate(screening)}
                          className="px-3.5 py-1.5 bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 border border-violet-500/30 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1 shadow-sm"
                        >
                          <Eye className="w-3.5 h-3.5" /> AI Lens <ChevronRight className="w-3.5 h-3.5" />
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

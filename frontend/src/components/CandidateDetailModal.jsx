import React from 'react';
import { X, Award, CheckCircle2, XCircle, Sparkles, HelpCircle, FileText, UserCheck, Download, Brain, ShieldAlert } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export default function CandidateDetailModal({ candidate, onClose, onToggleShortlist }) {
  if (!candidate) return null;

  const score = candidate.overallScore || 0;
  const breakdown = candidate.scoreBreakdown || {
    technicalSkillsScore: 8,
    experienceScore: 7,
    educationScore: 9,
    domainRelevanceScore: 8
  };

  const radarData = [
    { subject: 'Tech Skills', value: breakdown.technicalSkillsScore || 7, fullMark: 10 },
    { subject: 'Experience', value: breakdown.experienceScore || 7, fullMark: 10 },
    { subject: 'Education', value: breakdown.educationScore || 8, fullMark: 10 },
    { subject: 'Domain Fit', value: breakdown.domainRelevanceScore || 7.5, fullMark: 10 },
  ];

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(candidate, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Candidate_Evaluation_${candidate.candidateName.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="glass-panel max-w-4xl w-full max-h-[92vh] flex flex-col my-auto overflow-hidden shadow-2xl border-slate-700/80">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-start justify-between gap-4 bg-slate-900/90">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-extrabold text-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
              {candidate.candidateName ? candidate.candidateName.charAt(0).toUpperCase() : 'C'}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-white">{candidate.candidateName}</h2>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  Engine: {candidate.engineUsed || 'LLM Evaluator'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-3">
                <span>Email: {candidate.email || 'N/A'}</span>
                <span>•</span>
                <span>Applied For: {candidate.jdTitle}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Overall Score Badge */}
            <div className="text-right">
              <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">
                {score.toFixed(1)} / 10
              </div>
              <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">
                {candidate.fitLevel}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Scrollable */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Top Section: Radar Chart & Sub-Scores */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 glass-card p-5">
            <div>
              <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <Brain className="w-4 h-4 text-blue-400" />
                Multi-Criteria Breakdown Radar
              </h3>
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 10]} stroke="#475569" />
                    <Radar name="Candidate" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-4 flex flex-col justify-center">
              <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-1">Detailed Score Metrics</h3>

              {/* Technical Skills score bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-300">Technical Skills Match</span>
                  <span className="text-blue-400">{breakdown.technicalSkillsScore} / 10</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(breakdown.technicalSkillsScore / 10) * 100}%` }} />
                </div>
              </div>

              {/* Experience score bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-300">Experience & Seniority Fit</span>
                  <span className="text-emerald-400">{breakdown.experienceScore} / 10</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(breakdown.experienceScore / 10) * 100}%` }} />
                </div>
              </div>

              {/* Education score bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-300">Education & Academic Fit</span>
                  <span className="text-indigo-400">{breakdown.educationScore} / 10</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(breakdown.educationScore / 10) * 100}%` }} />
                </div>
              </div>

              {/* Domain Relevance bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-300">Domain & Architecture Alignment</span>
                  <span className="text-amber-400">{breakdown.domainRelevanceScore} / 10</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${(breakdown.domainRelevanceScore / 10) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Matched vs Missing Skills Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Matched required */}
            <div className="glass-card p-4 space-y-2 border-emerald-500/20 bg-emerald-950/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Matched Skills ({candidate.matchedSkills?.length || 0})
              </h4>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {candidate.matchedSkills && candidate.matchedSkills.length > 0 ? (
                  candidate.matchedSkills.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 text-xs font-semibold bg-emerald-500/20 text-emerald-300 rounded-md border border-emerald-500/30">
                      ✓ {s}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-500">None matched</span>
                )}
              </div>
            </div>

            {/* Missing required */}
            <div className="glass-card p-4 space-y-2 border-rose-500/20 bg-rose-950/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" /> Missing Skills ({candidate.missingRequiredSkills?.length || 0})
              </h4>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {candidate.missingRequiredSkills && candidate.missingRequiredSkills.length > 0 ? (
                  candidate.missingRequiredSkills.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 text-xs font-semibold bg-rose-500/20 text-rose-300 rounded-md border border-rose-500/30">
                      ✕ {s}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-emerald-400">All required skills present!</span>
                )}
              </div>
            </div>

            {/* Bonus skills */}
            <div className="glass-card p-4 space-y-2 border-blue-500/20 bg-blue-950/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
                <Award className="w-4 h-4" /> Bonus Competencies ({candidate.bonusSkills?.length || 0})
              </h4>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {candidate.bonusSkills && candidate.bonusSkills.length > 0 ? (
                  candidate.bonusSkills.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 text-xs font-semibold bg-blue-500/20 text-blue-300 rounded-md border border-blue-500/30">
                      + {s}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-500">None</span>
                )}
              </div>
            </div>
          </div>

          {/* AI Justification */}
          <div className="glass-card p-5 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              LLM Evaluation & Match Justification
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-950/80 p-4 rounded-xl border border-slate-800">
              {candidate.justification}
            </p>
          </div>

          {/* AI Interview Questions */}
          {candidate.recommendedInterviewQuestions && candidate.recommendedInterviewQuestions.length > 0 && (
            <div className="glass-card p-5 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-400" />
                Tailored AI Technical Interview Questions
              </h3>
              <div className="space-y-3">
                {candidate.recommendedInterviewQuestions.map((q, idx) => (
                  <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-blue-400">
                      <span>Focus: {q.focusArea || 'Technical Assessment'}</span>
                      <span className="text-[10px] text-slate-500">Q{idx + 1}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-100 font-sans">"{q.question}"</p>
                    <p className="text-[11px] text-slate-400 italic">Rationale: {q.rationale}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between">
          <button
            onClick={handleExportJson}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-200 hover:text-white rounded-xl text-xs font-medium border border-slate-700 hover:bg-slate-750 transition-all"
          >
            <Download className="w-4 h-4" /> Export Report (JSON)
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onToggleShortlist(candidate.id, !candidate.isShortlisted)}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${
                candidate.isShortlisted
                  ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-emerald-600/30'
                  : 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-600/30'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              {candidate.isShortlisted ? 'Shortlisted ✓' : 'Shortlist Candidate'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

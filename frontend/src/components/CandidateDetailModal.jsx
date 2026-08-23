import React, { useState } from 'react';
import { X, Award, CheckCircle2, Sparkles, HelpCircle, FileText, UserCheck, Download, Brain, ShieldAlert, Copy, Check, Eye } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export default function CandidateDetailModal({ candidate, onClose, onToggleShortlist }) {
  const [activeModalTab, setActiveModalTab] = useState('analytics');
  const [copiedQuestionIdx, setCopiedQuestionIdx] = useState(null);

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

  const handleCopyQuestion = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedQuestionIdx(idx);
    setTimeout(() => setCopiedQuestionIdx(null), 2000);
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(candidate, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Candidate_Evaluation_${(candidate.candidateName || 'Candidate').replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="glass-panel max-w-4xl w-full max-h-[92vh] flex flex-col my-auto overflow-hidden border-violet-500/30 shadow-2xl">
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex items-start justify-between gap-4 bg-[#0F1626]/90">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-violet-600/30">
              {candidate.candidateName ? candidate.candidateName.charAt(0).toUpperCase() : 'C'}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-black text-white">{candidate.candidateName}</h2>
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/30">
                  {candidate.engineUsed || 'LLM Engine'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-3 font-medium">
                <span>Contact: {candidate.email || 'N/A'}</span>
                <span>•</span>
                <span>Role: {candidate.jdTitle || 'Target Position'}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Overall Score Badge */}
            <div className="text-right">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                {score.toFixed(1)} / 10
              </div>
              <span className="text-[11px] font-extrabold text-emerald-400 uppercase tracking-wider">
                {candidate.fitLevel}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Sub-Navigation Bar */}
        <div className="flex items-center gap-2 px-6 pt-3 pb-1 border-b border-white/5 bg-[#090D16]/60">
          <button
            onClick={() => setActiveModalTab('analytics')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeModalTab === 'analytics'
                ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Brain className="w-4 h-4 text-violet-400" /> AI Radar & Match Analytics
          </button>
          <button
            onClick={() => setActiveModalTab('questions')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeModalTab === 'questions'
                ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-cyan-400" /> Tailored AI Interview Questions ({candidate.recommendedInterviewQuestions?.length || 0})
          </button>
          <button
            onClick={() => setActiveModalTab('document')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeModalTab === 'document'
                ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4 text-emerald-400" /> Raw Document Lens
          </button>
        </div>

        {/* Modal Content Scrollable */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-[#090D16]/40">
          {activeModalTab === 'analytics' && (
            <>
              {/* Radar Chart & Sub-Scores */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 glass-panel-interactive p-5">
                <div>
                  <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                    <Brain className="w-4 h-4 text-violet-400" />
                    Multi-Vector Radar Vector
                  </h3>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                        <PolarGrid stroke="rgba(255,255,255,0.1)" />
                        <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11, fontWeight: 'bold' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 10]} stroke="rgba(255,255,255,0.15)" />
                        <Radar name="Candidate" dataKey="value" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.4} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="space-y-4 flex flex-col justify-center">
                  <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-1">Score Sub-Vector Breakdown</h3>

                  {/* Technical Skills bar */}
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-slate-300">Technical Skills Match</span>
                      <span className="text-violet-400">{breakdown.technicalSkillsScore} / 10</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#090D16] rounded-full overflow-hidden border border-white/10">
                      <div className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full" style={{ width: `${(breakdown.technicalSkillsScore / 10) * 100}%` }} />
                    </div>
                  </div>

                  {/* Experience fit bar */}
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-slate-300">Experience & Seniority Fit</span>
                      <span className="text-emerald-400">{breakdown.experienceScore} / 10</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#090D16] rounded-full overflow-hidden border border-white/10">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: `${(breakdown.experienceScore / 10) * 100}%` }} />
                    </div>
                  </div>

                  {/* Education fit bar */}
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-slate-300">Academic & Education Alignment</span>
                      <span className="text-cyan-400">{breakdown.educationScore} / 10</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#090D16] rounded-full overflow-hidden border border-white/10">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: `${(breakdown.educationScore / 10) * 100}%` }} />
                    </div>
                  </div>

                  {/* Domain Relevance bar */}
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-slate-300">Domain & Architectural Relevance</span>
                      <span className="text-amber-400">{breakdown.domainRelevanceScore} / 10</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#090D16] rounded-full overflow-hidden border border-white/10">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full" style={{ width: `${(breakdown.domainRelevanceScore / 10) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Matched vs Missing Skills Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Matched */}
                <div className="glass-panel-interactive p-4 space-y-2 border-emerald-500/20 bg-emerald-950/10">
                  <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Matched Skills ({candidate.matchedSkills?.length || 0})
                  </h4>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {candidate.matchedSkills && candidate.matchedSkills.length > 0 ? (
                      candidate.matchedSkills.map((s, i) => (
                        <span key={i} className="px-2.5 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 rounded-lg border border-emerald-500/30">
                          ✓ {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-500 italic">None matched</span>
                    )}
                  </div>
                </div>

                {/* Missing */}
                <div className="glass-panel-interactive p-4 space-y-2 border-rose-500/20 bg-rose-950/10">
                  <h4 className="text-xs font-black uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4" /> Missing Skills ({candidate.missingRequiredSkills?.length || 0})
                  </h4>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {candidate.missingRequiredSkills && candidate.missingRequiredSkills.length > 0 ? (
                      candidate.missingRequiredSkills.map((s, i) => (
                        <span key={i} className="px-2.5 py-1 text-xs font-semibold bg-rose-500/20 text-rose-300 rounded-lg border border-rose-500/30">
                          ✕ {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-emerald-400 font-bold">100% skill coverage!</span>
                    )}
                  </div>
                </div>

                {/* Bonus */}
                <div className="glass-panel-interactive p-4 space-y-2 border-violet-500/20 bg-violet-950/10">
                  <h4 className="text-xs font-black uppercase tracking-wider text-violet-400 flex items-center gap-1.5">
                    <Award className="w-4 h-4" /> Bonus Competencies ({candidate.bonusSkills?.length || 0})
                  </h4>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {candidate.bonusSkills && candidate.bonusSkills.length > 0 ? (
                      candidate.bonusSkills.map((s, i) => (
                        <span key={i} className="px-2.5 py-1 text-xs font-semibold bg-violet-500/20 text-violet-300 rounded-lg border border-violet-500/30">
                          + {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-500 italic">None</span>
                    )}
                  </div>
                </div>
              </div>

              {/* AI Justification Narrative */}
              <div className="glass-panel-interactive p-5 space-y-3 border-white/10">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  LLM Evaluation & Match Justification
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-sans bg-[#090D16] p-4 rounded-xl border border-white/10">
                  {candidate.justification}
                </p>
              </div>
            </>
          )}

          {/* Tab 2: Interview Questions */}
          {activeModalTab === 'questions' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-cyan-400" />
                  Candidate-Specific AI Interview Question Generator
                </h3>
                <span className="text-xs text-slate-400">Synthesized to probe identified skill gaps</span>
              </div>

              {candidate.recommendedInterviewQuestions && candidate.recommendedInterviewQuestions.length > 0 ? (
                <div className="space-y-3">
                  {candidate.recommendedInterviewQuestions.map((q, idx) => (
                    <div key={idx} className="glass-panel-interactive p-4 border-white/10 space-y-2 relative group">
                      <div className="flex items-center justify-between text-xs font-bold text-cyan-400">
                        <span>Focus: {q.focusArea || 'Technical Assessment'}</span>
                        <button
                          onClick={() => handleCopyQuestion(q.question, idx)}
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-[11px] transition-colors"
                        >
                          {copiedQuestionIdx === idx ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-slate-400" /> Copy Question
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-white leading-snug">"{q.question}"</p>
                      <p className="text-xs text-slate-400 italic">Rationale: {q.rationale}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500 text-xs italic">
                  No custom interview questions generated for this profile.
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Document Lens */}
          {activeModalTab === 'document' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-400" />
                  Raw Ingested Resume Document Body
                </h3>
                <span className="text-xs text-slate-400 font-mono">Parsed text view</span>
              </div>

              <div className="p-4 rounded-xl bg-[#090D16] border border-white/10 text-xs font-mono text-slate-300 max-h-96 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                {candidate.rawText || 'No raw document text stored.'}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-[#0F1626]/90 flex items-center justify-between">
          <button
            onClick={handleExportJson}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl text-xs font-bold border border-white/10 transition-all"
          >
            <Download className="w-4 h-4" /> Export Report (JSON)
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onToggleShortlist(candidate.id, !candidate.isShortlisted)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg ${
                candidate.isShortlisted
                  ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-emerald-600/30'
                  : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 shadow-violet-600/30'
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

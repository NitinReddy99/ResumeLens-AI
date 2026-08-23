import React, { useState } from 'react';
import { FileText, Plus, Trash2, Briefcase, Award, CheckCircle, Tag, Sparkles } from 'lucide-react';

export default function JobDescriptionSelector({
  jds,
  selectedJd,
  setSelectedJd,
  onCreateJd,
  onDeleteJd
}) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    department: 'Engineering',
    description: '',
    requiredSkills: '',
    minYearsExperience: 2,
    minEducation: "Bachelor's Degree"
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;
    await onCreateJd(formData);
    setFormData({
      title: '',
      department: 'Engineering',
      description: '',
      requiredSkills: '',
      minYearsExperience: 2,
      minEducation: "Bachelor's Degree"
    });
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 border-white/10">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-violet-400" />
            Target Job Criteria Profiles ({jds.length})
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            Select an active Job Description profile to run candidate matching against, or construct a custom position specification.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl font-bold text-xs shadow-lg shadow-violet-600/30 hover:from-violet-500 hover:to-indigo-500 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Create Job Profile
        </button>
      </div>

      {/* Grid of JDs */}
      {jds.length === 0 ? (
        <div className="glass-panel p-12 text-center space-y-4 border-white/10">
          <FileText className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-300">No Target Job Descriptions Found</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Click "Create Job Profile" above or use "1-Click Demo Seed" in the navbar to load benchmark roles.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {jds.map((jd) => {
            const isSelected = selectedJd?.id === jd.id;
            return (
              <div
                key={jd.id}
                onClick={() => setSelectedJd(jd)}
                className={`glass-panel-interactive p-5 cursor-pointer relative flex flex-col justify-between transition-all duration-300 border-white/10 ${
                  isSelected
                    ? 'border-violet-500/80 bg-gradient-to-b from-violet-600/10 to-transparent ring-1 ring-violet-500/50 shadow-xl shadow-violet-950/40'
                    : 'hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider rounded-lg bg-white/5 text-violet-300 border border-white/10">
                      {jd.department || 'Engineering'}
                    </span>
                    {isSelected && (
                      <span className="flex items-center gap-1 text-[10px] font-extrabold text-emerald-300 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 shadow-sm">
                        <CheckCircle className="w-3 h-3 text-emerald-400" /> Active Target
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-black text-white mb-2">{jd.title}</h3>
                  <p className="text-xs text-slate-300 line-clamp-3 mb-4 leading-relaxed font-sans">{jd.description}</p>

                  {/* Criteria metrics */}
                  <div className="flex flex-wrap gap-2 text-[11px] text-slate-300 mb-4">
                    <span className="bg-[#090D16] px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1 font-semibold">
                      <Award className="w-3.5 h-3.5 text-amber-400" /> Min {jd.minYearsExperience || 2}+ Yrs
                    </span>
                    <span className="bg-[#090D16] px-2.5 py-1 rounded-lg border border-white/10 font-semibold">
                      {jd.minEducation || "Bachelor's Degree"}
                    </span>
                  </div>

                  {/* Required skills chips */}
                  {jd.requiredSkills && jd.requiredSkills.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">Required Competencies</p>
                      <div className="flex flex-wrap gap-1.5">
                        {jd.requiredSkills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-0.5 text-[10px] font-bold bg-violet-500/10 text-violet-300 rounded-md border border-violet-500/20"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-mono">
                    ID: {jd.id.substring(0, 10)}...
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteJd(jd.id);
                    }}
                    className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                    title="Delete Job Description"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="glass-panel max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto border-white/10 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-violet-400" />
                Define Target Job Description
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-white p-1">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">Job Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lead AI Systems Engineer"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-[#090D16] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">Department</label>
                  <input
                    type="text"
                    placeholder="e.g. AI Research & Systems"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-[#090D16] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">Job Description & Scope *</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Paste complete job description text, key responsibilities, and required qualifications..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-[#090D16] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">Required Skills (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="Python, PyTorch, LLMs, LangChain, Node.js, Docker, Kubernetes"
                  value={formData.requiredSkills}
                  onChange={(e) => setFormData({ ...formData, requiredSkills: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-[#090D16] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">Min Years Experience</label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={formData.minYearsExperience}
                    onChange={(e) => setFormData({ ...formData, minYearsExperience: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-4 py-2.5 text-xs bg-[#090D16] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">Minimum Education</label>
                  <select
                    value={formData.minEducation}
                    onChange={(e) => setFormData({ ...formData, minEducation: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-[#090D16] border border-white/10 rounded-xl text-white focus:outline-none focus:border-violet-500"
                  >
                    <option value="Associate / Diploma">Associate / Diploma</option>
                    <option value="Bachelor's Degree">Bachelor's Degree</option>
                    <option value="Master's Degree">Master's Degree</option>
                    <option value="Ph.D. / Doctorate">Ph.D. / Doctorate</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-600/30"
                >
                  Save Job Description Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

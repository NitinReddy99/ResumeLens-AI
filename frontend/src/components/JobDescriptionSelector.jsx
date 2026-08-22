import React, { useState } from 'react';
import { FileText, Plus, Trash2, Briefcase, Award, CheckCircle, Tag } from 'lucide-react';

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-5">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-400" />
            Target Job Descriptions ({jds.length})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Select an active Job Description to screen resumes against or define a new role profile.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium text-xs shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Create New Job Profile
        </button>
      </div>

      {/* Grid of JDs */}
      {jds.length === 0 ? (
        <div className="glass-panel p-12 text-center space-y-4">
          <FileText className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-semibold text-slate-300">No Job Descriptions Available</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Click "Create New Job Profile" above or use "1-Click Demo Seed" in the top bar to load pre-configured roles.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {jds.map((jd) => {
            const isSelected = selectedJd?.id === jd.id;
            return (
              <div
                key={jd.id}
                onClick={() => setSelectedJd(jd)}
                className={`glass-card p-5 cursor-pointer relative flex flex-col justify-between transition-all ${
                  isSelected
                    ? 'border-blue-500/80 bg-blue-950/20 ring-1 ring-blue-500/50 shadow-lg shadow-blue-500/10'
                    : 'hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-md bg-slate-800 text-blue-400 border border-slate-700">
                      {jd.department || 'Engineering'}
                    </span>
                    {isSelected && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        <CheckCircle className="w-3 h-3" /> Active Screening Target
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-white mb-2">{jd.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-3 mb-4">{jd.description}</p>

                  {/* Criteria metrics */}
                  <div className="flex flex-wrap gap-2 text-[11px] text-slate-300 mb-4">
                    <span className="bg-slate-900/80 px-2 py-1 rounded border border-slate-800 flex items-center gap-1">
                      <Award className="w-3 h-3 text-amber-400" /> Min {jd.minYearsExperience || 2}+ Yrs
                    </span>
                    <span className="bg-slate-900/80 px-2 py-1 rounded border border-slate-800">
                      {jd.minEducation || "Bachelor's Degree"}
                    </span>
                  </div>

                  {/* Required skills chips */}
                  {jd.requiredSkills && jd.requiredSkills.length > 0 && (
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase font-semibold text-slate-500 tracking-wider">Required Skills</p>
                      <div className="flex flex-wrap gap-1.5">
                        {jd.requiredSkills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 text-[10px] font-medium bg-blue-500/10 text-blue-300 rounded border border-blue-500/20"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    ID: {jd.id.substring(0, 10)}...
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteJd(jd.id);
                    }}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="glass-panel max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-400" />
                Define Target Job Description
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Job Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Senior Frontend Engineer"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Department</label>
                  <input
                    type="text"
                    placeholder="e.g. Core Engineering"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Job Description & Responsibilities *</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Paste complete job description text, key responsibilities, and qualifications..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Required Skills (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="React, TypeScript, Node.js, SQL, Docker, AWS"
                  value={formData.requiredSkills}
                  onChange={(e) => setFormData({ ...formData, requiredSkills: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Min Years Experience</label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={formData.minYearsExperience}
                    onChange={(e) => setFormData({ ...formData, minYearsExperience: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-3.5 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Minimum Education</label>
                  <select
                    value={formData.minEducation}
                    onChange={(e) => setFormData({ ...formData, minEducation: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Associate / Diploma">Associate / Diploma</option>
                    <option value="Bachelor's Degree">Bachelor's Degree</option>
                    <option value="Master's Degree">Master's Degree</option>
                    <option value="Ph.D. / Doctorate">Ph.D. / Doctorate</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-500 shadow-md shadow-blue-600/30"
                >
                  Save Job Description
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

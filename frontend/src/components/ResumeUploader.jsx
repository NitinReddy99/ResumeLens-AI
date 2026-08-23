import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, Trash2, User, Mail, Award, Cpu, Sparkles } from 'lucide-react';

export default function ResumeUploader({ resumes, onUpload, onDelete, onTriggerBatchScreening, selectedJd, loadingScreening }) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      await processFiles(files);
    }
  };

  const handleFileSelect = async (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await processFiles(files);
    }
  };

  const processFiles = async (fileList) => {
    setUploading(true);
    setUploadMessage({ type: 'info', text: `Ingesting & parsing ${fileList.length} resume(s)...` });
    try {
      for (let i = 0; i < fileList.length; i++) {
        await onUpload(fileList[i]);
      }
      setUploadMessage({ type: 'success', text: `Successfully ingested ${fileList.length} candidate resume(s)!` });
    } catch (err) {
      setUploadMessage({ type: 'error', text: err.message || 'Ingestion failed' });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Drag & Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`glass-panel p-10 text-center border-2 border-dashed cursor-pointer transition-all duration-300 ${
          isDragging
            ? 'border-violet-500 bg-violet-950/30 scale-[1.01] shadow-2xl shadow-violet-950/50'
            : 'border-white/10 hover:border-violet-500/40 hover:bg-[#0F1626]/80'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          accept=".pdf,.txt"
          multiple
          className="hidden"
        />

        <div className="max-w-md mx-auto space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600/20 to-indigo-600/10 border border-violet-500/30 text-violet-400 flex items-center justify-center mx-auto shadow-inner">
            <Upload className={`w-8 h-8 ${uploading ? 'animate-bounce text-violet-300' : ''}`} />
          </div>
          <div>
            <h3 className="text-base font-black text-white">
              {uploading ? 'Parsing Resume Entities...' : 'Drag & Drop Resumes (PDF or TXT)'}
            </h3>
            <p className="text-xs text-slate-400 mt-1 font-medium leading-relaxed">
              Automated entity extraction picks up candidate names, skills, contact emails, years of experience, and academic degrees.
            </p>
          </div>
          <button
            type="button"
            className="px-5 py-2.5 bg-white/5 text-slate-200 hover:text-white rounded-xl text-xs font-bold border border-white/10 hover:bg-white/10 transition-all inline-flex items-center gap-2"
          >
            Select Local PDF/TXT Files
          </button>
        </div>
      </div>

      {/* Status Feedback Toast */}
      {uploadMessage && (
        <div
          className={`p-4 rounded-xl border text-xs font-bold flex items-center justify-between shadow-lg ${
            uploadMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : uploadMessage.type === 'error'
              ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              : 'bg-violet-500/10 border-violet-500/30 text-violet-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {uploadMessage.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
            {uploadMessage.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400" />}
            <span>{uploadMessage.text}</span>
          </div>
          <button onClick={() => setUploadMessage(null)} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Repository Action Header */}
      <div className="glass-panel p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-white/10">
        <div>
          <h3 className="text-base font-black text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-violet-400" />
            Ingested Resumes Repository ({resumes.length})
          </h3>
          <p className="text-xs text-slate-400 mt-0.5 font-medium">
            Active Target Role: <span className="font-bold text-violet-300">{selectedJd ? selectedJd.title : 'None Selected'}</span>
          </p>
        </div>

        <button
          onClick={onTriggerBatchScreening}
          disabled={!selectedJd || resumes.length === 0 || loadingScreening}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-violet-600/30 hover:from-violet-500 hover:to-indigo-500 transition-all disabled:opacity-50"
        >
          <Cpu className={`w-4 h-4 ${loadingScreening ? 'animate-spin' : ''}`} />
          {loadingScreening ? 'Running Match Evaluation...' : `Run LLM Screening (${resumes.length} Resumes)`}
        </button>
      </div>

      {/* Parsed Resumes Cards Grid */}
      {resumes.length === 0 ? (
        <div className="glass-panel p-12 text-center text-slate-400 space-y-2 border-white/10">
          <p className="text-sm font-bold text-slate-300">No resumes ingested yet.</p>
          <p className="text-xs text-slate-400">Upload candidate files above or click "1-Click Demo Seed" in the navbar.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resumes.map((resume) => (
            <div key={resume.id} className="glass-panel-interactive p-5 space-y-3 relative group border-white/10">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-violet-500/10 border border-violet-500/30 text-violet-400 flex items-center justify-center font-black text-base shadow-sm">
                    {resume.candidateName ? resume.candidateName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white">{resume.candidateName}</h4>
                    <p className="text-xs text-slate-400 flex items-center gap-1.5 font-medium mt-0.5">
                      {resume.email && (
                        <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-slate-500" /> {resume.email}</span>
                      )}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onDelete(resume.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                  title="Remove candidate"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Extra details pills */}
              <div className="flex flex-wrap gap-2 text-[11px] text-slate-300">
                <span className="bg-[#090D16] px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1 font-semibold">
                  <Award className="w-3.5 h-3.5 text-amber-400" /> {resume.estimatedYearsExperience || 0} Yrs Experience
                </span>
                <span className="bg-[#090D16] px-2.5 py-1 rounded-lg border border-white/10 font-semibold">
                  {resume.educationLevel || "Bachelor's Degree"}
                </span>
              </div>

              {/* Extracted Skills */}
              {resume.skills && resume.skills.length > 0 && (
                <div>
                  <p className="text-[10px] uppercase font-extrabold text-slate-400 mb-1">Extracted Skills ({resume.skills.length})</p>
                  <div className="flex flex-wrap gap-1 max-h-16 overflow-y-auto">
                    {resume.skills.map((skill, i) => (
                      <span key={i} className="px-2 py-0.5 text-[10px] font-semibold bg-white/5 text-slate-300 rounded-md border border-white/10">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Resume Excerpt */}
              {resume.extractedSnippet && (
                <div className="pt-2 border-t border-white/5">
                  <p className="text-[10px] uppercase font-extrabold text-slate-400 mb-1">Extracted Document Snippet</p>
                  <p className="text-[11px] font-mono text-slate-400 bg-[#090D16] p-2.5 rounded-lg border border-white/5 line-clamp-2">
                    {resume.extractedSnippet}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

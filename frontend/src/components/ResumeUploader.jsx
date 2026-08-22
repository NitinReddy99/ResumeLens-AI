import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, Trash2, User, Mail, Phone, Award, Cpu, RefreshCw } from 'lucide-react';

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
    setUploadMessage({ type: 'info', text: `Uploading and parsing ${fileList.length} resume(s)...` });
    try {
      for (let i = 0; i < fileList.length; i++) {
        await onUpload(fileList[i]);
      }
      setUploadMessage({ type: 'success', text: `Successfully parsed ${fileList.length} resume(s)!` });
    } catch (err) {
      setUploadMessage({ type: 'error', text: err.message || 'Upload failed' });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Drag & Drop Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`glass-panel p-10 text-center border-2 border-dashed cursor-pointer transition-all duration-200 ${
          isDragging
            ? 'border-blue-500 bg-blue-950/30 scale-[1.01]'
            : 'border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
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
          <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mx-auto shadow-inner">
            <Upload className={`w-7 h-7 ${uploading ? 'animate-bounce' : ''}`} />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              {uploading ? 'Parsing Resumes...' : 'Drag & Drop Resumes (PDF or TXT)'}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Supports single or batch upload. Automated entity extraction picks up Skills, Experience, Contact, and Education.
            </p>
          </div>
          <button
            type="button"
            className="px-4 py-2 bg-slate-800 text-slate-200 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 hover:bg-slate-750 transition-all inline-flex items-center gap-2"
          >
            Browse Files
          </button>
        </div>
      </div>

      {/* Upload Feedback Status */}
      {uploadMessage && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-medium flex items-center justify-between ${
            uploadMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              : uploadMessage.type === 'error'
              ? 'bg-red-500/10 border-red-500/30 text-red-400'
              : 'bg-blue-500/10 border-blue-500/30 text-blue-400'
          }`}
        >
          <div className="flex items-center gap-2">
            {uploadMessage.type === 'success' && <CheckCircle2 className="w-4 h-4" />}
            {uploadMessage.type === 'error' && <AlertCircle className="w-4 h-4" />}
            <span>{uploadMessage.text}</span>
          </div>
          <button onClick={() => setUploadMessage(null)} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Action Header for Screening */}
      <div className="glass-panel p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-400" />
            Parsed Candidates Repository ({resumes.length})
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Active JD Target: <span className="font-semibold text-blue-300">{selectedJd ? selectedJd.title : 'None Selected'}</span>
          </p>
        </div>

        <button
          onClick={onTriggerBatchScreening}
          disabled={!selectedJd || resumes.length === 0 || loadingScreening}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all disabled:opacity-50"
        >
          <Cpu className={`w-4 h-4 ${loadingScreening ? 'animate-spin' : ''}`} />
          {loadingScreening ? 'Running LLM Matching...' : `Run LLM Screening (${resumes.length} Candidates)`}
        </button>
      </div>

      {/* Grid of Parsed Resumes */}
      {resumes.length === 0 ? (
        <div className="glass-panel p-12 text-center text-slate-400 space-y-2">
          <p className="text-sm">No resumes parsed yet.</p>
          <p className="text-xs text-slate-500">Upload PDF/TXT resumes above or click "1-Click Demo Seed" in the navbar.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resumes.map((resume) => (
            <div key={resume.id} className="glass-card p-5 space-y-3 relative group">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">
                    {resume.candidateName ? resume.candidateName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{resume.candidateName}</h4>
                    <p className="text-xs text-slate-400 flex items-center gap-2">
                      {resume.email && (
                        <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-slate-500" /> {resume.email}</span>
                      )}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onDelete(resume.id)}
                  className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
                  title="Remove candidate"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Extra details */}
              <div className="flex flex-wrap gap-2 text-[11px] text-slate-300">
                <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800 flex items-center gap-1">
                  <Award className="w-3 h-3 text-amber-400" /> {resume.estimatedYearsExperience || 0} Yrs Experience
                </span>
                <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  {resume.educationLevel || "Bachelor's Degree"}
                </span>
              </div>

              {/* Skills */}
              {resume.skills && resume.skills.length > 0 && (
                <div>
                  <p className="text-[10px] uppercase font-semibold text-slate-500 mb-1">Extracted Skills ({resume.skills.length})</p>
                  <div className="flex flex-wrap gap-1 max-h-16 overflow-y-auto">
                    {resume.skills.map((skill, i) => (
                      <span key={i} className="px-2 py-0.5 text-[10px] bg-slate-800 text-slate-300 rounded border border-slate-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Extracted snippet */}
              {resume.extractedSnippet && (
                <div className="pt-2 border-t border-slate-800/60">
                  <p className="text-[10px] uppercase font-semibold text-slate-500 mb-1">Resume Excerpt</p>
                  <p className="text-[11px] font-mono text-slate-400 bg-slate-950 p-2 rounded border border-slate-900 line-clamp-2">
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

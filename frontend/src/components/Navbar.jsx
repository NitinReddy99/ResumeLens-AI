import React, { useState } from 'react';
import { Sparkles, Key, Upload, FileText, Users, GitCompare, Eye, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Navbar({ activeTab, setActiveTab, apiKey, setApiKey, onSeedData, loadingSeed }) {
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [keyInput, setKeyInput] = useState(apiKey);

  const handleSaveKey = (e) => {
    e.preventDefault();
    setApiKey(keyInput);
    setShowKeyModal(false);
  };

  const handleTriggerSeed = async () => {
    await onSeedData();
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.55 },
      colors: ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B']
    });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#090D16]/80 backdrop-blur-2xl border-b border-white/10 px-4 lg:px-8 py-3.5 shadow-2xl shadow-black/50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3.5">
          <div className="relative group cursor-pointer" onClick={() => setActiveTab('screening')}>
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-500 rounded-xl blur opacity-40 group-hover:opacity-80 transition duration-300"></div>
            <div className="relative p-2.5 rounded-xl bg-[#0F1626] border border-white/10 text-white flex items-center justify-center">
              <Eye className="w-6 h-6 text-violet-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-extrabold tracking-tight text-white">
                Resume<span className="gradient-text-purple">Lens AI</span>
              </h1>
              <span className="px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20">
                PRO ENGINE v2.0
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">Autonomous Semantic Matching & Candidate Intelligence</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-[#0F1626]/80 p-1.5 rounded-2xl border border-white/10 backdrop-blur-md">
          <button
            onClick={() => setActiveTab('screening')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
              activeTab === 'screening'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Users className="w-4 h-4" />
            Candidate Matrix
          </button>
          <button
            onClick={() => setActiveTab('compare')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
              activeTab === 'compare'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <GitCompare className="w-4 h-4" />
            Battle Arena
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
              activeTab === 'upload'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Upload className="w-4 h-4" />
            Ingest Resumes
          </button>
          <button
            onClick={() => setActiveTab('jds')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
              activeTab === 'jds'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <FileText className="w-4 h-4" />
            Target JDs
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Seed Demo Button */}
          <button
            onClick={handleTriggerSeed}
            disabled={loadingSeed}
            className="group relative flex items-center gap-2 px-4 py-2 text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-xl hover:bg-amber-500/20 transition-all duration-200 disabled:opacity-50 shadow-md shadow-amber-950/40"
          >
            <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform duration-200" />
            {loadingSeed ? 'Seeding Data...' : '1-Click Demo Seed'}
          </button>

          {/* Gemini API Key Modal Trigger */}
          <button
            onClick={() => setShowKeyModal(true)}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all duration-200 ${
              apiKey
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Key className="w-3.5 h-3.5 text-violet-400" />
            {apiKey ? 'Gemini API Active' : 'LLM Engine Key'}
          </button>
        </div>
      </div>

      {/* API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="glass-panel max-w-md w-full p-6 space-y-5 border border-violet-500/30 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-violet-500/20 border border-violet-500/30 text-violet-300">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Gemini 1.5 LLM Engine</h3>
                  <p className="text-xs text-slate-400">Configure Live Google Gemini API Integration</p>
                </div>
              </div>
              <button 
                onClick={() => setShowKeyModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-violet-500/10 border border-violet-500/20 space-y-1.5 text-xs text-violet-200">
              <p className="font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-violet-400" /> Hybrid LLM Architecture
              </p>
              <p className="text-slate-300">
                If an API key is provided, ResumeLens AI queries Google Gemini 1.5 Flash live. If left empty, it runs our high-precision local semantic evaluator engine seamlessly!
              </p>
            </div>

            <form onSubmit={handleSaveKey} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Google Gemini API Key</label>
                <input
                  type="password"
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full px-4 py-2.5 text-sm bg-[#090D16] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors"
                />
              </div>
              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => { setKeyInput(''); setApiKey(''); setShowKeyModal(false); }}
                  className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
                >
                  Reset / Clear Key
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-600/30 transition-all"
                >
                  Save Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}

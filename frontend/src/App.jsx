import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import JobDescriptionSelector from './components/JobDescriptionSelector';
import ResumeUploader from './components/ResumeUploader';
import CandidateTable from './components/CandidateTable';
import CandidateDetailModal from './components/CandidateDetailModal';
import CandidateComparison from './components/CandidateComparison';
import AnalyticsSummary from './components/AnalyticsSummary';

import {
  fetchHealth,
  fetchResumes,
  uploadResumeFile,
  deleteResume,
  fetchJobDescriptions,
  createJobDescription,
  deleteJobDescription,
  fetchScreenings,
  runBatchScreening,
  toggleShortlistStatus,
  seedSampleData
} from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('screening');
  const [apiKey, setApiKey] = useState('');

  const [jds, setJds] = useState([]);
  const [selectedJd, setSelectedJd] = useState(null);

  const [resumes, setResumes] = useState([]);
  const [screenings, setScreenings] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const [loadingSeed, setLoadingSeed] = useState(false);
  const [loadingScreening, setLoadingScreening] = useState(false);
  const [backendStatus, setBackendStatus] = useState('connecting');

  // Initial load
  useEffect(() => {
    loadInitialData();
  }, []);

  // When selected JD changes, fetch screenings
  useEffect(() => {
    if (selectedJd) {
      loadScreenings(selectedJd.id);
    } else {
      setScreenings([]);
    }
  }, [selectedJd]);

  const loadInitialData = async () => {
    try {
      await fetchHealth();
      setBackendStatus('connected');

      const loadedJds = await fetchJobDescriptions();
      setJds(loadedJds);
      if (loadedJds.length > 0) {
        setSelectedJd(loadedJds[0]);
      }

      const loadedResumes = await fetchResumes();
      setResumes(loadedResumes);
    } catch (err) {
      console.error('Backend connection failed:', err);
      setBackendStatus('error');
    }
  };

  const loadScreenings = async (jdId) => {
    try {
      const data = await fetchScreenings(jdId);
      setScreenings(data);
    } catch (err) {
      console.error('Failed to load screenings:', err);
    }
  };

  // 1-Click Seed Handler
  const handleSeed = async () => {
    setLoadingSeed(true);
    try {
      await seedSampleData();
      const updatedJds = await fetchJobDescriptions();
      setJds(updatedJds);
      if (updatedJds.length > 0) setSelectedJd(updatedJds[0]);

      const updatedResumes = await fetchResumes();
      setResumes(updatedResumes);

      if (updatedJds.length > 0) {
        await loadScreenings(updatedJds[0].id);
      }
    } catch (err) {
      alert('Seeding error: ' + err.message);
    } finally {
      setLoadingSeed(false);
    }
  };

  // Upload Resume
  const handleUploadResume = async (file) => {
    const result = await uploadResumeFile(file);
    const updated = await fetchResumes();
    setResumes(updated);

    // Auto-run screening for new resume if JD selected
    if (selectedJd) {
      await handleBatchScreening();
    }
    return result;
  };

  // Delete Resume
  const handleDeleteResume = async (id) => {
    await deleteResume(id);
    const updated = await fetchResumes();
    setResumes(updated);
    if (selectedJd) loadScreenings(selectedJd.id);
  };

  // Create JD
  const handleCreateJd = async (jdData) => {
    const created = await createJobDescription(jdData);
    const updated = await fetchJobDescriptions();
    setJds(updated);
    setSelectedJd(created.jobDescription);
  };

  // Delete JD
  const handleDeleteJd = async (id) => {
    await deleteJobDescription(id);
    const updated = await fetchJobDescriptions();
    setJds(updated);
    if (selectedJd?.id === id) {
      setSelectedJd(updated.length > 0 ? updated[0] : null);
    }
  };

  // Batch LLM Screening
  const handleBatchScreening = async () => {
    if (!selectedJd) return;
    setLoadingScreening(true);
    try {
      await runBatchScreening(selectedJd.id, apiKey);
      await loadScreenings(selectedJd.id);
    } catch (err) {
      alert('Screening error: ' + err.message);
    } finally {
      setLoadingScreening(false);
    }
  };

  // Toggle Shortlist Status
  const handleToggleShortlist = async (screeningId, isShortlisted) => {
    await toggleShortlistStatus(screeningId, isShortlisted);
    if (selectedJd) loadScreenings(selectedJd.id);

    if (selectedCandidate && selectedCandidate.id === screeningId) {
      setSelectedCandidate(prev => prev ? { ...prev, isShortlisted } : null);
    }
  };

  return (
    <div className="min-h-screen bg-[#090D16] bg-grid-pattern text-slate-100 flex flex-col font-sans relative overflow-x-hidden">
      {/* Background ambient lighting blur spots */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      {/* Top Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        apiKey={apiKey}
        setApiKey={setApiKey}
        onSeedData={handleSeed}
        loadingSeed={loadingSeed}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 space-y-6">
        {/* Backend offline warning if any */}
        {backendStatus === 'error' && (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center justify-between shadow-lg">
            <span>⚠️ Backend server API is offline or unreachable at http://localhost:5000</span>
            <button onClick={loadInitialData} className="px-3 py-1 bg-amber-500/20 rounded-lg hover:bg-amber-500/30">
              Retry Connection
            </button>
          </div>
        )}

        {/* High Level Dashboard Metrics */}
        {activeTab === 'screening' && (
          <AnalyticsSummary screenings={screenings} jds={jds} />
        )}

        {/* Tab 1: Candidate Screening Matrix */}
        {activeTab === 'screening' && (
          <CandidateTable
            screenings={screenings}
            selectedJd={selectedJd}
            onSelectCandidate={(candidate) => setSelectedCandidate(candidate)}
            onToggleShortlist={handleToggleShortlist}
            onTriggerBatchScreening={handleBatchScreening}
            loadingScreening={loadingScreening}
          />
        )}

        {/* Tab 2: Upload Resumes */}
        {activeTab === 'upload' && (
          <ResumeUploader
            resumes={resumes}
            onUpload={handleUploadResume}
            onDelete={handleDeleteResume}
            onTriggerBatchScreening={handleBatchScreening}
            selectedJd={selectedJd}
            loadingScreening={loadingScreening}
          />
        )}

        {/* Tab 3: Target Job Descriptions */}
        {activeTab === 'jds' && (
          <JobDescriptionSelector
            jds={jds}
            selectedJd={selectedJd}
            setSelectedJd={setSelectedJd}
            onCreateJd={handleCreateJd}
            onDeleteJd={handleDeleteJd}
          />
        )}

        {/* Tab 4: Side-by-Side Comparison */}
        {activeTab === 'compare' && (
          <CandidateComparison
            screenings={screenings}
            selectedJd={selectedJd}
          />
        )}
      </main>

      {/* Detail Assessment Modal */}
      {selectedCandidate && (
        <CandidateDetailModal
          candidate={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
          onToggleShortlist={handleToggleShortlist}
        />
      )}

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 py-6 px-4 text-center text-xs text-slate-400 font-medium">
        <p className="flex items-center justify-center gap-2">
          <span>ResumeLens AI</span>
          <span>•</span>
          <span>Autonomous Candidate Intelligence & Semantic Matching Platform</span>
        </p>
      </footer>
    </div>
  );
}

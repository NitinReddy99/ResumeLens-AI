const API_BASE_URL = 'http://localhost:5000/api';

export async function fetchHealth() {
  const res = await fetch(`${API_BASE_URL}/health`);
  return res.json();
}

export async function fetchResumes() {
  const res = await fetch(`${API_BASE_URL}/resumes`);
  return res.json();
}

export async function uploadResumeFile(file) {
  const formData = new FormData();
  formData.append('resume', file);
  const res = await fetch(`${API_BASE_URL}/resumes/upload`, {
    method: 'POST',
    body: formData
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || 'Failed to upload resume');
  }
  return res.json();
}

export async function deleteResume(id) {
  const res = await fetch(`${API_BASE_URL}/resumes/${id}`, { method: 'DELETE' });
  return res.json();
}

export async function fetchJobDescriptions() {
  const res = await fetch(`${API_BASE_URL}/jds`);
  return res.json();
}

export async function createJobDescription(jdData) {
  const res = await fetch(`${API_BASE_URL}/jds`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(jdData)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to create job description');
  }
  return res.json();
}

export async function deleteJobDescription(id) {
  const res = await fetch(`${API_BASE_URL}/jds/${id}`, { method: 'DELETE' });
  return res.json();
}

export async function fetchScreenings(jdId) {
  const res = await fetch(`${API_BASE_URL}/screenings/${jdId}`);
  return res.json();
}

export async function runScreening(resumeId, jdId, apiKey = '') {
  const res = await fetch(`${API_BASE_URL}/screen`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resumeId, jdId, apiKey })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Screening failed');
  }
  return res.json();
}

export async function runBatchScreening(jdId, apiKey = '') {
  const res = await fetch(`${API_BASE_URL}/screen/batch`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jdId, apiKey })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Batch screening failed');
  }
  return res.json();
}

export async function toggleShortlistStatus(screeningId, isShortlisted, statusNotes = '') {
  const res = await fetch(`${API_BASE_URL}/screenings/${screeningId}/shortlist`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ isShortlisted, statusNotes })
  });
  return res.json();
}

export async function seedSampleData() {
  const res = await fetch(`${API_BASE_URL}/seed`, { method: 'POST' });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to seed sample data');
  }
  return res.json();
}

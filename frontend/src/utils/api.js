const BASE_ML_URL = import.meta.env.VITE_ML_URL || 'http://localhost:8000';

// --- ML Services ---
export const generateResume = async (profile) => {
  const res = await fetch(`${BASE_ML_URL}/generate-resume`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(profile)
  });
  return res.json();
};

export const getJobMatch = async (matchData) => {
  const res = await fetch(`${BASE_ML_URL}/job-match`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(matchData)
  });
  return res.json();
};

export const getTrustScore = async (employerData) => {
  const res = await fetch(`${BASE_ML_URL}/trust-score`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employerData)
  });
  return res.json();
};

export const triggerSOS = async (sosData) => {
  const res = await fetch(`${BASE_ML_URL}/sos/trigger`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sosData)
  });
  return res.json();
};

// --- MongoDB Atlas Data Services ---

export const getJobs = async () => {
  const res = await fetch(`${BASE_ML_URL}/jobs`);
  return res.json();
};

export const getJobById = async (jobId) => {
  const res = await fetch(`${BASE_ML_URL}/jobs/${jobId}`);
  if (!res.ok) throw new Error("Job not found");
  return res.json();
};

export const getUser = async (phone) => {
  const res = await fetch(`${BASE_ML_URL}/user/${phone}`);
  if (!res.ok) throw new Error("User not found");
  return res.json();
};

export const updateProfile = async (profileData) => {
  const res = await fetch(`${BASE_ML_URL}/user/profile`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(profileData)
  });
  return res.json();
};

export const applyToJob = async (appData) => {
  const res = await fetch(`${BASE_ML_URL}/apply`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(appData)
  });
  return res.json();
};

export const getUserApplications = async (phone) => {
  const res = await fetch(`${BASE_ML_URL}/applications/${phone}`);
  return res.json();
};

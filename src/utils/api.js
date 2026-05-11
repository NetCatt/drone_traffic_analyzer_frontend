const BASE_URL = import.meta.env.VITE_API_URL || "";

export async function uploadVideo(file) {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${BASE_URL}/analyze`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Upload failed");
  }
  return res.json(); // { job_id }
}

export async function pollStatus(jobId) {
  const res = await fetch(`${BASE_URL}/status/${jobId}`);
  return res.json(); // { status, summary? }
}

export function getVideoUrl(jobId) {
  return `${BASE_URL}/video/${jobId}`;
}

export function getStreamUrl(jobId) {
  return `${BASE_URL}/stream/${jobId}`;
}

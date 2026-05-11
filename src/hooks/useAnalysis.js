import { useState, useCallback, useRef } from "react";
import { uploadVideo, pollStatus, getVideoUrl, getStreamUrl } from "../utils/api";

export function useAnalysis() {
  const [status, setStatus] = useState("idle");
  const [jobId, setJobId] = useState(null);
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(null);
  const intervalRef = useRef(null);

  const analyze = useCallback(async (file) => {
    try {
      setError(null);
      setStatus("uploading");

      const { job_id } = await uploadVideo(file);
      setJobId(job_id);
      setStatus("processing");

      // Poll every 3 seconds until done or error
      intervalRef.current = setInterval(async () => {
        try {
          const result = await pollStatus(job_id);
          if (result.status === "done") {
            clearInterval(intervalRef.current);
            setSummary(result.summary);
            setStatus("done");
          } else if (result.status === "error") {
            clearInterval(intervalRef.current);
            setError(result.message);
            setStatus("error");
          }
        } catch (pollErr) {
          // Network error during polling — keep trying
          console.warn("Poll error, retrying...", pollErr);
        }
      }, 3000);
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, []);

  const reset = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setStatus("idle");
    setJobId(null);
    setSummary(null);
    setError(null);
  }, []);

  return { status, jobId, summary, error, analyze, reset, getVideoUrl, getStreamUrl };
}

import { useAnalysis } from "./hooks/useAnalysis";
import UploadZone from "./components/UploadZone";
import ProcessingView from "./components/ProcessingView";
import ResultsView from "./components/ResultsView";

export default function App() {
  const { status, jobId, summary, error, analyze, reset, getVideoUrl, getStreamUrl } =
    useAnalysis();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background gradient blobs */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent-blue/5 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-accent-purple/5 blur-[120px]" />
      </div>

      {/* Header */}
      <header className="text-center mb-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-xl">
            🛩️
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight gradient-text">
            Drone Traffic Analyzer
          </h1>
        </div>
        <p className="text-slate-400 max-w-lg mx-auto text-sm leading-relaxed">
          Upload aerial drone footage. Get AI-powered flow analysis,
          anomaly detection, and congestion heatmaps — instantly.
        </p>
      </header>

      {/* State Machine Views */}
      <main className="w-full flex flex-col items-center">
        {status === "idle" && <UploadZone onUpload={analyze} />}

        {(status === "uploading" || status === "processing") && (
          <ProcessingView
            status={status}
            streamUrl={jobId ? getStreamUrl(jobId) : null}
          />
        )}

        {status === "done" && (
          <ResultsView
            videoUrl={getVideoUrl(jobId)}
            summary={summary}
            onReset={reset}
          />
        )}

        {status === "error" && (
          <div className="glass-card rounded-2xl p-8 text-center max-w-md border border-accent-red/20">
            <div className="text-4xl mb-4">❌</div>
            <h2 className="text-xl font-bold text-accent-red mb-2">
              Something went wrong
            </h2>
            <p className="text-slate-400 text-sm mb-6">{error}</p>
            <button
              onClick={reset}
              className="px-6 py-2.5 rounded-xl font-semibold text-sm bg-surface-800 border border-surface-600 hover:bg-surface-700 hover:border-accent-blue/40 transition-all duration-300 cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 text-xs text-slate-600">
        YOLOv8 · ByteTrack · FastAPI · React
      </footer>
    </div>
  );
}

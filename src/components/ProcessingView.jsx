export default function ProcessingView({ status, streamUrl }) {
  const isUploading = status === "uploading";
  return (
    <div id="processing-view" className="w-full max-w-5xl flex flex-col items-center justify-center gap-8 py-12">
      {!isUploading && streamUrl && (
        <div className="w-full glass-card rounded-2xl overflow-hidden border border-white/5 glow-blue">
          <img
            src={streamUrl}
            alt="Live traffic analysis stream"
            className="w-full aspect-video bg-black object-contain"
          />
        </div>
      )}

      <div className="relative w-24 h-24">
        <div className="absolute inset-0 rounded-full border-2 border-surface-700" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent-cyan border-r-accent-blue animate-spin-slow" />
        <div className="absolute inset-2 rounded-full bg-accent-cyan/5 animate-pulse-ring" />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-8 h-8 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isUploading ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            )}
          </svg>
        </div>
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-100 mb-2">
          {isUploading ? "Uploading Video..." : "Analyzing Traffic..."}
        </h2>
        <p className="text-slate-400 max-w-md text-sm leading-relaxed">
          {isUploading
            ? "Sending your footage to the server."
            : "Running YOLOv8 + ByteTrack pipeline. This may take a minute."}
        </p>
      </div>
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-accent-cyan"
            style={{ animation: `float 1.4s ease-in-out ${i * 0.2}s infinite` }} />
        ))}
      </div>
    </div>
  );
}

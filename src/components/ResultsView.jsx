import { useState } from "react";
import StatCard from "./StatCard";
import ClassBreakdown from "./ClassBreakdown";
import DirectionCompass from "./DirectionCompass";
import ZoneGrid from "./ZoneGrid";
import FlowLegend from "./FlowLegend";

export default function ResultsView({ videoUrl, summary, onReset }) {
  const [videoError, setVideoError] = useState(false);

  return (
    <div id="results-view" className="w-full max-w-5xl flex flex-col gap-8">
      {/* Video Player */}
      <div className="glass-card rounded-2xl overflow-hidden border border-white/5 glow-blue">
        <video
          id="result-video-player"
          controls
          autoPlay
          playsInline
          preload="metadata"
          onError={() => setVideoError(true)}
          className="w-full aspect-video bg-black"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
        {videoError && (
          <div className="px-4 py-3 text-sm text-amber-300 bg-amber-500/10 border-t border-amber-500/20">
            Browser could not decode this video stream. Open the direct file: {" "}
            <a href={videoUrl} target="_blank" rel="noreferrer" className="underline text-amber-200">
              view processed video
            </a>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon="🚗"
          label="Total Vehicles"
          value={summary?.total_vehicles ?? "—"}
          accent="blue"
        />
        <StatCard
          icon="⚠️"
          label="Anomalies"
          value={summary?.anomaly_count ?? "—"}
          accent="red"
        />
        <StatCard
          icon="⚡"
          label="Avg Speed (px/f)"
          value={summary?.avg_speed_px_per_frame ?? "—"}
          accent="cyan"
        />
        <StatCard
          icon="⏱️"
          label="Avg Dwell Time"
          value={`${summary?.avg_dwell_time ?? "—"}s`}
          accent="orange"
        />
        <StatCard
          icon="🟠"
          label="Congested Vehicles"
          value={summary?.congested_count ?? "—"}
          accent="orange"
        />
        <StatCard
          icon="➡️"
          label="Boundary Crossings"
          value={
            summary?.boundary_crossings
              ? Object.values(summary.boundary_crossings).reduce((a, b) => a + b, 0)
              : "—"
          }
          accent="green"
        />
      </div>

      {/* Boundary Crossing Details (if available) */}
      {summary?.boundary_crossings && (
        <div className="glass-card rounded-xl p-4 border border-white/5 glow-green">
          <h3 className="text-sm font-semibold text-green-300 mb-3">
            Boundary Crossing Details ({summary?.boundary_mode ?? "one_way"} mode)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {Object.entries(summary.boundary_crossings).map(([box, count]) => (
              <div key={box} className="bg-surface-800/50 rounded px-3 py-2 text-center">
                <div className="text-xs text-surface-400 capitalize">{box}</div>
                <div className="text-lg font-bold text-green-300">{count}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Class Breakdown + Directions + Zones */}
      <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 320px" }}>
          <ClassBreakdown classCount={summary?.class_counts ?? {}} />
        </div>
        <div style={{ width: "220px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <DirectionCompass directionCounts={summary?.direction_counts ?? {}} />
          <div style={{ height: 8 }} />
          <ZoneGrid zoneCounts={summary?.zone_counts ?? {}} />
        </div>
      </div>

      {/* Legend */}
      <FlowLegend />

      {/* Reset Button */}
      <div className="flex justify-center pt-2">
        <button
          id="analyze-another-btn"
          onClick={onReset}
          className="px-8 py-3 rounded-xl font-semibold text-sm
            bg-surface-800 border border-surface-600
            hover:bg-surface-700 hover:border-accent-blue/40
            transition-all duration-300 cursor-pointer
            hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]"
        >
          ← Analyze Another Video
        </button>
      </div>
    </div>
  );
}

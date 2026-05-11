export default function StatCard({ label, value, icon, accent = "blue" }) {
  const accentStyles = {
    blue: {
      text: "text-accent-blue",
      bg: "bg-accent-blue/10",
      border: "border-accent-blue/20",
      glow: "shadow-[0_0_20px_rgba(59,130,246,0.1)]",
    },
    red: {
      text: "text-accent-red",
      bg: "bg-accent-red/10",
      border: "border-accent-red/20",
      glow: "shadow-[0_0_20px_rgba(239,68,68,0.1)]",
    },
    green: {
      text: "text-accent-green",
      bg: "bg-accent-green/10",
      border: "border-accent-green/20",
      glow: "shadow-[0_0_20px_rgba(16,185,129,0.1)]",
    },
    amber: {
      text: "text-accent-amber",
      bg: "bg-accent-amber/10",
      border: "border-accent-amber/20",
      glow: "shadow-[0_0_20px_rgba(245,158,11,0.1)]",
    },
    cyan: {
      text: "text-accent-cyan",
      bg: "bg-accent-cyan/10",
      border: "border-accent-cyan/20",
      glow: "shadow-[0_0_20px_rgba(6,182,212,0.1)]",
    },
    purple: {
      text: "text-accent-purple",
      bg: "bg-accent-purple/10",
      border: "border-accent-purple/20",
      glow: "shadow-[0_0_20px_rgba(139,92,246,0.1)]",
    },
    orange: {
      text: "text-orange-400",
      bg: "bg-orange-400/10",
      border: "border-orange-400/20",
      glow: "shadow-[0_0_20px_rgba(245,158,11,0.1)]",
    },
  };

  const s = accentStyles[accent] || accentStyles.blue;

  return (
    <div
      id={`stat-${label.toLowerCase().replace(/\s+/g, "-")}`}
      className={`
        glass-card rounded-2xl p-6 text-center
        border ${s.border} ${s.glow}
        transition-all duration-300
        hover:scale-105 hover:border-white/10
      `}
    >
      {icon && (
        <div className={`text-3xl mb-3 ${s.text}`}>{icon}</div>
      )}
      <div className={`text-4xl font-extrabold tracking-tight ${s.text}`}>
        {value}
      </div>
      <div className="text-slate-400 text-sm mt-2 font-medium uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

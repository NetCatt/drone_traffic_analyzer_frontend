const items = [
  { color: "bg-green-500", label: "Normal Flow" },
  { color: "bg-red-500", label: "Anomaly (Wrong-way)" },
  { color: "bg-yellow-400", label: "Trajectory Trail" },
  { color: "bg-gradient-to-r from-blue-500 to-red-500", label: "Density Heatmap (Low → High)" },
];

export default function FlowLegend() {
  return (
    <div
      id="flow-legend"
      className="glass-card rounded-2xl p-5 border border-white/5"
    >
      <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">
        Overlay Legend
      </h3>
      <div className="flex flex-wrap gap-4">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-2.5">
            <span
              className={`w-4 h-4 rounded-sm ${item.color} shrink-0`}
            />
            <span className="text-sm text-slate-400">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

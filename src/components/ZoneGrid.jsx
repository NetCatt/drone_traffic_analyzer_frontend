export default function ZoneGrid({ zoneCounts = {} }) {
  const zones = [
    { key: "zone_1", label: "Z1" },
    { key: "zone_2", label: "Z2" },
    { key: "zone_3", label: "Z3" },
    { key: "zone_4", label: "Z4" },
  ];

  const counts = zones.map((z) => zoneCounts[z.key] || 0);
  const maxCount = Math.max(...counts, 0);

  return (
    <div style={{ padding: 16, borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)", backgroundColor: "rgba(10,10,15,0.75)" }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0", marginBottom: 8 }}>Zone Activity</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {zones.map((z, idx) => {
          const count = zoneCounts[z.key] || 0;
          const isBusiest = count === maxCount && maxCount > 0;
          return (
            <div key={z.key} style={{ padding: 10, borderRadius: 8, backgroundColor: isBusiest ? "rgba(59,130,246,0.12)" : "rgba(255,255,255,0.02)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: 12, color: "#cbd5e1", fontWeight: 600 }}>{z.label}</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: isBusiest ? "#ffffff" : "#94a3b8", marginTop: 6 }}>{count}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

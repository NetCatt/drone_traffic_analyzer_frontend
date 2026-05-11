export default function DirectionCompass({ directionCounts = {} }) {
  const directions = ["North", "East", "South", "West"];
  const total = directions.reduce((s, d) => s + (directionCounts[d] || 0), 0);
  const dominant = directions.reduce((best, d) => {
    return (directionCounts[d] || 0) > (directionCounts[best] || 0) ? d : best;
  }, "North");

  const arrow = (dir) => {
    const styles = { fontSize: "18px", color: dir === dominant ? "#ffffff" : "#9ca3af" };
    switch (dir) {
      case "North":
        return <div style={styles}>↑</div>;
      case "South":
        return <div style={styles}>↓</div>;
      case "East":
        return <div style={styles}>→</div>;
      case "West":
        return <div style={styles}>←</div>;
      default:
        return null;
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
      <div style={{ fontSize: "14px", fontWeight: 600, color: "#e2e8f0" }}>Direction Activity</div>
      <div style={{ display: "grid", gridTemplateColumns: "80px 80px 80px", gridTemplateRows: "40px 40px", gap: "6px", alignItems: "center" }}>
        <div style={{ gridColumn: "2 / 3", gridRow: "1 / 2", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>{arrow("North")}<div style={{ fontSize: "12px", color: "#cbd5e1" }}>{directionCounts["North"] || 0}</div></div>
        </div>

        <div style={{ gridColumn: "3 / 4", gridRow: "2 / 3", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>{arrow("East")}<div style={{ fontSize: "12px", color: "#cbd5e1" }}>{directionCounts["East"] || 0}</div></div>
        </div>

        <div style={{ gridColumn: "2 / 3", gridRow: "2 / 3", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
          <div style={{ fontSize: "18px", fontWeight: 700, color: "#94a3b8" }}>{total}</div>
          <div style={{ fontSize: "10px", color: "#9ca3af" }}>total</div>
        </div>

        <div style={{ gridColumn: "1 / 2", gridRow: "2 / 3", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>{arrow("West")}<div style={{ fontSize: "12px", color: "#cbd5e1" }}>{directionCounts["West"] || 0}</div></div>
        </div>

        <div style={{ gridColumn: "2 / 3", gridRow: "3 / 4", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>{arrow("South")}<div style={{ fontSize: "12px", color: "#cbd5e1" }}>{directionCounts["South"] || 0}</div></div>
        </div>
      </div>
    </div>
  );
}

export default function ClassBreakdown({ classCount = {} }) {
  const classes = [
    { name: "car", icon: "🚗", color: "#60a5fa" },
    { name: "motorcycle", icon: "🏍️", color: "#f59e0b" },
    { name: "bus", icon: "🚌", color: "#a78bfa" },
    { name: "truck", icon: "🚚", color: "#34d399" },
  ];

  const total = classes.reduce((sum, cls) => sum + (classCount[cls.name] || 0), 0);

  return (
    <div
      style={{
        padding: "24px",
        borderRadius: "16px",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        backgroundColor: "rgba(20, 20, 30, 0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        style={{
          fontSize: "16px",
          fontWeight: "600",
          marginBottom: "16px",
          color: "#e2e8f0",
        }}
      >
        Vehicle Types
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {classes.map((cls) => {
          const count = classCount[cls.name] || 0;
          const percentage = total > 0 ? (count / total) * 100 : 0;

          return (
            <div key={cls.name}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "6px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "500",
                    color: "#cbd5e1",
                  }}
                >
                  <span style={{ fontSize: "18px" }}>{cls.icon}</span>
                  <span style={{ textTransform: "capitalize" }}>{cls.name}</span>
                </div>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: cls.color,
                  }}
                >
                  {count}
                </span>
              </div>

              <div
                style={{
                  height: "8px",
                  borderRadius: "4px",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${percentage}%`,
                    backgroundColor: cls.color,
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {total > 0 && (
        <div
          style={{
            marginTop: "12px",
            paddingTop: "12px",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            fontSize: "12px",
            color: "#94a3b8",
          }}
        >
          Total: {total} vehicles
        </div>
      )}
    </div>
  );
}

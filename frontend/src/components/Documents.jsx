const CLASS_COLORS = {
  Invoice: "#3b82f6",
  Resume: "#10b981",
  "Utility Bill": "#f59e0b",
  Other: "#94a3b8",
  Unclassifiable: "#ef4444",
};

export default function Documents({ docs, results }) {
  if (!docs.length) {
    return (
      <div className="state">
        No PDFs found. Drop files into <code>backend/files/</code>.
      </div>
    );
  }

  return (
    <div className="grid">
      {docs.map((name) => {
        const r = results[name] || {};
        const cls = r.class || "—";
        const color = CLASS_COLORS[cls] || "#64748b";
        return (
          <div key={name} className="card">
            <div className="card-head">
              <span className="file-icon">📄</span>
              <span
                className="badge"
                style={{ background: color + "22", color }}
              >
                {cls}
              </span>
            </div>
            <div className="card-title" title={name}>
              {name}
            </div>
            {Object.entries(r)
              .filter(([k]) => k !== "class")
              .slice(0, 4)
              .map(([k, v]) => (
                <div key={k} className="row">
                  <span className="row-key">{k}</span>
                  <span className="row-val">{String(v)}</span>
                </div>
              ))}
          </div>
        );
      })}
    </div>
  );
}

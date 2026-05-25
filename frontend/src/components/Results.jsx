import { useMemo, useState } from "react";

export default function Results({ results }) {
  const [filter, setFilter] = useState("All");

  const classes = useMemo(() => {
    const set = new Set(Object.values(results).map((r) => r.class || "—"));
    return ["All", ...set];
  }, [results]);

  const entries = Object.entries(results).filter(
    ([, r]) => filter === "All" || r.class === filter
  );

  if (!entries.length) {
    return <div className="state">No extracted results yet.</div>;
  }

  return (
    <div>
      <div className="filter-row">
        {classes.map((c) => (
          <button
            key={c}
            className={`chip ${filter === c ? "active" : ""}`}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="result-list">
        {entries.map(([name, r]) => (
          <details key={name} className="result-item" open>
            <summary>
              <span className="result-name">{name}</span>
              <span className="result-class">{r.class || "—"}</span>
            </summary>
            <table className="kv-table">
              <tbody>
                {Object.entries(r)
                  .filter(([k]) => k !== "class")
                  .map(([k, v]) => (
                    <tr key={k}>
                      <td className="k">{k}</td>
                      <td className="v">{String(v)}</td>
                    </tr>
                  ))}
                {Object.keys(r).length === 1 && (
                  <tr>
                    <td className="k" colSpan={2}>
                      No structured fields extracted.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </details>
        ))}
      </div>
    </div>
  );
}

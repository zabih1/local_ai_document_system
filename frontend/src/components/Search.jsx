import { useState } from "react";
import { api } from "../api.js";

export default function Search() {
  const [q, setQ] = useState("");
  const [k, setK] = useState(5);
  const [hits, setHits] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function submit(e) {
    e.preventDefault();
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.search(q, k);
      setHits(res.hits || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form className="query-form" onSubmit={submit}>
        <input
          className="query-input"
          placeholder="e.g. payments due in May"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select
          className="k-select"
          value={k}
          onChange={(e) => setK(Number(e.target.value))}
        >
          {[3, 5, 8, 10].map((n) => (
            <option key={n} value={n}>
              top {n}
            </option>
          ))}
        </select>
        <button className="btn" disabled={loading || !q.trim()}>
          {loading ? "Searching…" : "Search"}
        </button>
      </form>

      {error && <div className="state error">{error}</div>}

      {hits && !hits.length && (
        <div className="state">No matches found.</div>
      )}

      {hits && hits.length > 0 && (
        <div className="hits">
          {hits.map((h, i) => (
            <div key={i} className="hit">
              <div className="hit-head">
                <span className="hit-rank">#{i + 1}</span>
                <span className="hit-source">{h.source || "unknown"}</span>
              </div>
              <p className="hit-text">{h.snippet || ""}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

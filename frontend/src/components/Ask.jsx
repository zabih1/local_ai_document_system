import { useState } from "react";
import { api } from "../api.js";

const EXAMPLES = [
  "Who has DevOps experience?",
  "When is the invoice due?",
  "How much electricity was used?",
];

export default function Ask() {
  const [q, setQ] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function submit(e) {
    e?.preventDefault();
    const question = q.trim();
    if (!question) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.ask(question);
      setHistory((h) => [{ q: question, a: res.answer }, ...h]);
      setQ("");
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
          placeholder="Ask anything about your documents…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="btn" disabled={loading || !q.trim()}>
          {loading ? "Thinking…" : "Ask"}
        </button>
      </form>

      <div className="examples">
        <span className="examples-label">Try:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            className="chip"
            onClick={() => setQ(ex)}
            type="button"
          >
            {ex}
          </button>
        ))}
      </div>

      {error && <div className="state error">{error}</div>}

      <div className="qa-thread">
        {history.map((item, i) => (
          <div key={i} className="qa-pair">
            <div className="qa-q">
              <span className="qa-label">Q</span>
              <span>{item.q}</span>
            </div>
            <div className="qa-a">
              <span className="qa-label answer">A</span>
              <span>{item.a}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

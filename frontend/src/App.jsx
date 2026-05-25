import { useEffect, useState } from "react";
import { api } from "./api.js";
import Documents from "./components/Documents.jsx";
import Results from "./components/Results.jsx";
import Search from "./components/Search.jsx";
import Ask from "./components/Ask.jsx";

const TABS = [
  { id: "documents", label: "Documents" },
  { id: "results", label: "Extracted Fields" },
  { id: "search", label: "Semantic Search" },
  { id: "ask", label: "Ask (RAG)" },
];

export default function App() {
  const [tab, setTab] = useState("documents");
  const [docs, setDocs] = useState([]);
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const [d, r] = await Promise.all([
          api.listDocuments(),
          api.getResults(),
        ]);
        setDocs(d.documents || []);
        setResults(r || {});
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="logo">DA</span>
          <div>
            <h1>Local Document AI</h1>
            <p className="sub">
              Classify, extract, search & ask — all running locally.
            </p>
          </div>
        </div>
        <div className="stats">
          <Stat label="Documents" value={docs.length} />
          <Stat
            label="Classified"
            value={
              Object.values(results).filter(
                (v) => v.class && v.class !== "Unclassifiable"
              ).length
            }
          />
        </div>
      </header>

      <nav className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="content">
        {loading && <div className="state">Loading documents…</div>}
        {error && (
          <div className="state error">
            Failed to reach backend: {error}
            <div className="hint">
              Make sure FastAPI is running at <code>127.0.0.1:8000</code>.
            </div>
          </div>
        )}
        {!loading && !error && (
          <>
            {tab === "documents" && <Documents docs={docs} results={results} />}
            {tab === "results" && <Results results={results} />}
            {tab === "search" && <Search />}
            {tab === "ask" && <Ask />}
          </>
        )}
      </main>

      <footer className="footer">
        FastAPI · LangChain · Ollama · FAISS
      </footer>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

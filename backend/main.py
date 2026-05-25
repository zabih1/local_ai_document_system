"""FastAPI app: classify + extract on startup, expose /search and /ask endpoints."""

import json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.config import FILES_DIR, OUTPUT_FILE
from src.loader import load_documents
from src.pipeline import process_all
from src.search import build_vector_store, search
from src.qa import ask

app = FastAPI(title="Local Document AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

_state = {"signature": None, "docs": {}, "results": {}, "db": None}


def _files_signature():
    return tuple(sorted(
        (p.name, p.stat().st_mtime_ns)
        for p in FILES_DIR.iterdir()
        if p.suffix.lower() == ".pdf"
    ))


def _refresh():
    sig = _files_signature()
    if sig == _state["signature"]:
        return
    docs = load_documents()
    results = process_all(docs)
    OUTPUT_FILE.write_text(json.dumps(results, indent=2), encoding="utf-8")
    _state.update(
        signature=sig,
        docs=docs,
        results=results,
        db=build_vector_store(docs) if docs else None,
    )


_refresh()


@app.get("/")
def root():
    _refresh()
    return {"documents": list(_state["docs"].keys())}


@app.get("/results")
def get_results():
    _refresh()
    return _state["results"]


@app.get("/search")
def search_endpoint(q: str, k: int = 5):
    _refresh()
    if _state["db"] is None:
        return {"query": q, "hits": []}
    return {"query": q, "hits": search(_state["db"], q, k)}


@app.get("/ask")
def ask_endpoint(q: str):
    _refresh()
    if _state["db"] is None:
        return {"question": q, "answer": "No documents loaded."}
    return {"question": q, "answer": ask(_state["db"], q)}

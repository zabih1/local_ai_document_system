# Local Document AI

A fully local AI service that ingests PDFs, classifies them, extracts structured
fields, and exposes semantic search + question answering. Ships with a FastAPI
backend and a React (Vite) frontend. 100% open source: **LangChain + Ollama
(qwen2.5:1.5b)**, **HuggingFace Sentence Transformers**, **FAISS**.

## What it does

1. Reads every PDF in [backend/files/](backend/files/) and cleans the text.
2. Classifies each document as `Invoice`, `Resume`, `Utility Bill`, `Other`, or `Unclassifiable`.
3. Extracts structured fields:
   - Invoice: `invoice_number`, `date`, `company`, `total_amount`
   - Resume: `name`, `email`, `phone`, `experience_years`
   - Utility Bill: `account_number`, `date`, `usage_kwh`, `amount_due`
4. Writes results to [backend/output.json](backend/output.json).
5. Builds a FAISS index for semantic search.
6. **(Bonus)** Answers natural-language questions via local RAG.
7. Serves a React UI to browse documents, fields, search, and ask questions.

## Project layout

```
solvefy_company/
├── backend/
│   ├── files/              # input PDFs
│   ├── src/
│   │   ├── config.py       # paths, model names, schemas
│   │   ├── llm.py          # ChatOllama + HuggingFace embeddings
│   │   ├── loader.py       # PDF loading + text cleaning
│   │   ├── classifier.py   # document classification
│   │   ├── extractor.py    # field extraction
│   │   ├── search.py       # FAISS vector store + similarity search
│   │   ├── qa.py           # bonus: local RAG QA
│   │   └── pipeline.py     # orchestrates classify + extract
│   ├── main.py             # FastAPI app
│   ├── output.json         # generated results
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── api.js
    │   ├── components/     # Documents, Results, Search, Ask
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Setup

### 1. Ollama

```bash
ollama pull qwen2.5:1.5b
ollama serve
```

### 2. Backend (FastAPI)

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

On startup the app loads PDFs from `backend/files/`, runs classification +
extraction, writes `output.json`, and builds the FAISS index. Drop new PDFs
into `backend/files/` and the next request will pick them up automatically.

Open <http://127.0.0.1:8000/docs> for the auto-generated Swagger UI.

### 3. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Opens at <http://localhost:5173>. The backend allows CORS from this origin.

## Quick start (Windows)

Once dependencies are installed, double-click [start.bat](start.bat) at the
project root. It opens two terminals:

- **Backend** — activates the conda `base` environment and runs `uvicorn main:app --reload` from `backend/`.
- **Frontend** — runs `npm run dev` from `frontend/`.

Ollama must already be running (`ollama serve`).

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/` | List loaded documents |
| GET | `/results` | Classifications + extracted fields (same as `output.json`) |
| GET | `/search?q=...&k=5` | Semantic search over the FAISS index |
| GET | `/ask?q=...` | Local RAG question answering |

### Examples

```bash
curl "http://127.0.0.1:8000/results"
curl "http://127.0.0.1:8000/search?q=payments+due+in+January"
curl "http://127.0.0.1:8000/ask?q=Who+has+DevOps+experience"
```

## Frontend tabs

- **Documents** — grid of loaded PDFs with classification badges.
- **Extracted Fields** — structured fields per document, filterable by class.
- **Semantic Search** — FAISS similarity search over document chunks.
- **Ask (RAG)** — natural-language Q&A against the corpus.

## Libraries

- `langchain-ollama` — local LLM (`qwen2.5:1.5b`) in JSON mode
- `langchain-community` — `PyPDFLoader`, `HuggingFaceEmbeddings`, `FAISS`
- `sentence-transformers/all-MiniLM-L6-v2` — local embeddings
- `fastapi` + `uvicorn` — HTTP interface
- `react` + `vite` — frontend UI

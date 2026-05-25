# Frontend — Local Document AI

React + Vite UI for the FastAPI backend.

## Setup

```bash
cd frontend
npm install
npm run dev
```

Opens at <http://localhost:5173>. API calls to `/api/*` are proxied to the
FastAPI server at `http://127.0.0.1:8000` (configured in `vite.config.js`).

## Run the backend first

```bash
cd backend
uvicorn main:app --reload
```

## Tabs

- **Documents** — grid of loaded PDFs with classification badges.
- **Extracted Fields** — structured fields per document, filterable by class.
- **Semantic Search** — FAISS similarity search over document chunks.
- **Ask (RAG)** — natural-language Q&A against the corpus.

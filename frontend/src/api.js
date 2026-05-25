const BASE = "/api";

async function getJSON(path) {
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

export const api = {
  listDocuments: () => getJSON("/"),
  getResults: () => getJSON("/results"),
  search: (q, k = 5) =>
    getJSON(`/search?q=${encodeURIComponent(q)}&k=${k}`),
  ask: (q) => getJSON(`/ask?q=${encodeURIComponent(q)}`),
};

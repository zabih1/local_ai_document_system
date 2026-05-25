from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from src.llm import embeddings


def build_vector_store(docs):
    splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=100)
    chunks = []
    for name, text in docs.items():
        chunks += splitter.create_documents([text], metadatas=[{"source": name}])
    return FAISS.from_documents(chunks, embeddings)


def search(db, query, k=5):
    hits = db.similarity_search(query, k=k)
    return [{"source": h.metadata["source"], "snippet": h.page_content} for h in hits]

from langchain_community.document_loaders import PyPDFLoader
from src.config import FILES_DIR


def load_documents():
    docs = {}
    for path in sorted(FILES_DIR.iterdir()):
        if path.suffix.lower() != ".pdf":
            continue
        pages = PyPDFLoader(str(path)).load()
        text = " ".join(p.page_content for p in pages).split()
        docs[path.name] = " ".join(text)
    return docs

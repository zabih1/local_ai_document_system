from langchain_ollama import ChatOllama
from langchain_community.embeddings import HuggingFaceEmbeddings
from src.config import MODEL, EMBED_MODEL

llm = ChatOllama(model=MODEL, temperature=0, format="json")
chat_llm = ChatOllama(model=MODEL, temperature=0)
embeddings = HuggingFaceEmbeddings(model_name=EMBED_MODEL)

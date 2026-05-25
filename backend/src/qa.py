from src.llm import chat_llm


def ask(db, question, k=4):
    hits = db.similarity_search(question, k=k)
    context = "\n\n".join(f"[{h.metadata['source']}] {h.page_content}" for h in hits)
    prompt = (
        "Answer using only the excerpts. Cite sources like [filename.pdf]. "
        "If unknown, say so.\n\n"
        f"Excerpts:\n{context}\n\nQuestion: {question}"
    )
    return chat_llm.invoke(prompt).content

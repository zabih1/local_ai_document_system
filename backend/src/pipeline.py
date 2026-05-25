from src.classifier import classify
from src.extractor import extract


def process_all(docs):
    results = {}
    for name, text in docs.items():
        cls = classify(text)
        results[name] = {"class": cls, **extract(cls, text)}
    return results

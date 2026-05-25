import json
from src.llm import llm
from src.config import SCHEMAS


def _to_int_years(value):
    if isinstance(value, int):
        return value
    if isinstance(value, float):
        return int(value)
    if isinstance(value, dict):
        return sum(v for v in value.values() if isinstance(v, (int, float)))
    if isinstance(value, list):
        total = 0
        for item in value:
            if isinstance(item, (int, float)):
                total += item
            elif isinstance(item, dict):
                for v in item.values():
                    if isinstance(v, (int, float)):
                        total += v
        return total or None
    if isinstance(value, str) and value.strip().isdigit():
        return int(value.strip())
    return None


def extract(doc_class, text):
    if doc_class not in SCHEMAS:
        return {}
    fields = SCHEMAS[doc_class]
    prompt = (
        f"Extract these fields from the document and return ONLY a JSON object "
        f"with exactly these keys: {', '.join(fields)}. "
        "experience_years must be a single integer = total years of professional experience "
        "(sum of all roles). Do NOT return a list or dict for experience_years. "
        "Numbers must be plain JSON numbers. Use null for missing values.\n\n"
        f"Document:\n{text[:4000]}"
    )
    raw = llm.invoke(prompt).content
    data = json.loads(raw)
    result = {f: data.get(f) for f in fields}
    if "experience_years" in result:
        result["experience_years"] = _to_int_years(result["experience_years"])
    return result

from pathlib import Path

MODEL = "qwen2.5:1.5b"
EMBED_MODEL = "sentence-transformers/all-MiniLM-L6-v2"

ROOT = Path(__file__).resolve().parent.parent
FILES_DIR = ROOT / "files"
OUTPUT_FILE = ROOT / "output.json"

SCHEMAS = {
    "Invoice": ["invoice_number", "date", "company", "total_amount"],
    "Resume": ["name", "email", "phone", "experience_years"],
    "Utility Bill": ["account_number", "date", "usage_kwh", "amount_due"],
}

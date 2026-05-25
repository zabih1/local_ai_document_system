import json
from src.llm import llm

INSTRUCTIONS = """Classify the document into exactly ONE of these five labels:

1. Invoice         - a business bill from a vendor with an invoice number and total amount due.
2. Resume          - a CV listing a person's work experience, education, skills, and contact info.
3. Utility Bill    - a bill from an electricity, water, or gas provider showing usage (kWh, m^3) and an account number.
4. Other           - any real document that is none of the above (guides, articles, manuals, contracts, reports, books).
5. Unclassifiable  - empty, corrupted, or unreadable text.

Rules:
- A document that lists a person's job history is a Resume, never a Utility Bill.
- A guide / handbook / article without an invoice number or usage units is Other.
- Choose Utility Bill ONLY if usage units (kWh, m^3, gallons) are present.

Examples:
Document: "Invoice #INV-2024-001 ... Total Due: $1,200 ... ACME Corp" -> {"class": "Invoice"}
Document: "Jane Smith ... jane@x.com ... Software Engineer at Google 2020-2023" -> {"class": "Resume"}
Document: "Account 998-2211 ... Electricity used: 412 kWh ... Amount due $89" -> {"class": "Utility Bill"}
Document: "Careers Guide: how to choose a career path ... chapter 1 ..." -> {"class": "Other"}
Document: "" -> {"class": "Unclassifiable"}

Reply with JSON: {"class": "<label>"} and nothing else."""


def classify(text):
    prompt = f"{INSTRUCTIONS}\n\nDocument:\n{text[:3000]}"
    raw = llm.invoke(prompt).content
    label = json.loads(raw).get("class", "Unclassifiable")
    allowed = {"Invoice", "Resume", "Utility Bill", "Other", "Unclassifiable"}
    return label if label in allowed else "Unclassifiable"

"""Extract the one-year MBA Word file into landing/content/mba-ai/en.json.

Usage: python tools/in-person/import_mba.py <path-to-EUA_MBA_Artificial_Intelligence_One_Year.docx>
"""
import json
import re
import sys
from pathlib import Path

from docx import Document

ROOT = Path(__file__).resolve().parents[2] / "landing" / "content" / "mba-ai"
COURSE_KEYS = [
    "Accounting and Managerial Economics",
    "Data Analysis for Business Decisions",
    "Corporate Finance and Investment",
    "Machine Learning for Managers",
    "Marketing and Customer Strategy",
    "Leadership and Organizational Behavior",
    "Applied Research Design",
    "Operations and Competitive Strategy",
    "Generative AI and Process Automation",
    "AI Governance and Business Law",
    "New Venture Creation",
    "Enterprise Transformation",
    "Field Research and Pilot Evaluation",
    "Applied Master’s Thesis and Defense",
]
OVERVIEW = {
    "Who the MBA prepares",
    "Courses and student workload",
    "The year month by month",
    "How a study week works",
    "Assessment and independent work",
}
JUNK = re.compile(r"^\d{2}\s+/|SEMESTER|CREDIT REGISTER|ANNUAL CALENDAR|TEACHING MODEL")


def main():
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    path = Path(sys.argv[1])
    doc = Document(path)
    paras = [(p.style.name, p.text.strip()) for p in doc.paragraphs if p.text.strip()]
    intro = next(t for s, t in paras if s == "Normal" and "MBA prepares" in t)
    facts = {}
    for row in doc.tables[0].rows:
        key, val = row.cells[0].text.strip(), row.cells[1].text.strip()
        if key and val and key != "Proposed format":
            facts[key] = val

    courses = []
    cur = None
    buf = []
    for style, text in paras:
        if style == "Heading 1" and text in COURSE_KEYS:
            if cur:
                courses.append({"title": cur, "summary": " ".join(buf)[:400]})
            cur, buf = text, []
        elif cur and style == "Normal" and len(text) > 40:
            if text.startswith("Applied case") or text.startswith("Assessment"):
                continue
            buf.append(text)
        elif cur and style == "Heading 1" and text not in COURSE_KEYS:
            courses.append({"title": cur, "summary": " ".join(buf)[:400]})
            cur, buf = None, []
    if cur:
        courses.append({"title": cur, "summary": " ".join(buf)[:400]})

    sections = []
    i = 0
    while i < len(paras):
        style, text = paras[i]
        if style == "Heading 1" and text in OVERVIEW:
            body = []
            i += 1
            while i < len(paras) and paras[i][0] != "Heading 1":
                if paras[i][0] in ("Normal", "List Paragraph") and len(paras[i][1]) > 30:
                    if not JUNK.search(paras[i][1]):
                        body.append(paras[i][1])
                i += 1
            sections.append({"title": text, "paragraphs": body[:6]})
            continue
        i += 1

    out = {
        "title": "MBA in Artificial Intelligence",
        "subtitle": "Proposed curriculum for one academic year",
        "intro": intro,
        "facts": facts,
        "sections": sections,
        "courses": courses,
    }
    ROOT.mkdir(parents=True, exist_ok=True)
    (ROOT / "en.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"Wrote {ROOT / 'en.json'} ({len(courses)} courses)")


if __name__ == "__main__":
    main()
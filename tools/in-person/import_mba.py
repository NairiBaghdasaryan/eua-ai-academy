"""Extract revised MBA Word files into landing/content/mba-ai/{en,hy}.json.

Usage:
  python tools/in-person/import_mba.py <folder> en
  python tools/in-person/import_mba.py <folder> hy

Looks under <folder>/1 year MBA/ (and Հայերեն/ for hy) for *Revised* MBA docx.
"""
import json
import re
import sys
from pathlib import Path

from docx import Document

ROOT = Path(__file__).resolve().parents[2] / "landing" / "content" / "mba-ai"

COURSE_GATE = {
    "en": "How the weeks fit together",
    "hy": "Շաբաթական բեռնվածությունը",
}
COURSE_STOP = {
    "en": {
        "Why higher sales can hide a loss of profit",
        "The investment case for an AI assistant",
        "Assessment and independent work",
        "Decisions before the first intake",
    },
    "hy": {
        "Ինչու է վաճառքն աճում, իսկ շահույթը՝ նվազում",
        "Արժե՞ ներդրում կատարել ԱԲ օգնականի մեջ",
        "Գնահատում և ինքնուրույն աշխատանք",
        "Որոշումներ առաջին ընդունելությունից առաջ",
    },
}
FACT_KEYS = {
    "en": {
        "Duration": "Duration",
        "Curriculum": "Curriculum",
        "Choice": "Choice",
        "Workload": "Workload",
    },
    "hy": {
        "Տևողություն": "Duration",
        "Կառուցվածք": "Curriculum",
        "Ընտրություն": "Choice",
        "Բեռնվածություն": "Workload",
    },
}
JUNK = re.compile(r"^\d{2}\s+/|SEMESTER|CREDIT REGISTER|ANNUAL CALENDAR|TEACHING MODEL|ՈՒՍՈՒՄՆԱԿԱՆ")


def find_docx(folder: Path, lang: str) -> Path:
    base = folder / "1 year MBA"
    if lang == "hy":
        search = [base / "Հայերեն", base]
    else:
        search = [base, folder]
    candidates = []
    for root in search:
        if not root.is_dir():
            continue
        for path in root.glob("*.docx"):
            name = path.name.lower()
            if name.startswith("~$"):
                continue
            if "mba" not in name or "artificial" not in name:
                continue
            if lang == "hy" and "_hy" not in name:
                continue
            if lang == "en" and "_hy" in name:
                continue
            score = (10 if "revised" in name else 0) + path.stat().st_mtime / 1e10
            candidates.append((score, path))
    if not candidates:
        raise SystemExit(f"No MBA docx for lang={lang} under {folder}")
    return max(candidates)[1]


def section_body(paras, start):
    body = []
    i = start
    while i < len(paras) and paras[i][0] != "Heading 1":
        style, text = paras[i]
        if style in ("Normal", "List Paragraph") and len(text) > 30 and not JUNK.search(text):
            body.append(text)
        i += 1
    return body[:8], i


def extract(doc: Document, lang: str) -> dict:
    paras = [(p.style.name, p.text.strip()) for p in doc.paragraphs if p.text.strip()]
    title = next((t for s, t in paras if s == "Title"), "MBA in Artificial Intelligence")
    subtitle = next(
        (t for s, t in paras if s == "Normal" and len(t) < 120 and "curriculum" in t.lower()),
        next((t for s, t in paras if s == "Normal" and "նախագիծ" in t), ""),
    )
    if lang == "hy":
        intro = next((t for s, t in paras if s == "Normal" and len(t) > 120 and "Երևան" in t), "")
    else:
        intro = next((t for s, t in paras if s == "Normal" and len(t) > 120 and "Yerevan" in t), "")
    if not intro:
        intro = next((t for s, t in paras if s == "Normal" and len(t) > 120), "")

    facts = {}
    key_map = FACT_KEYS[lang]
    for row in doc.tables[0].rows:
        key, val = row.cells[0].text.strip(), row.cells[1].text.strip()
        if not key or not val or key in ("Proposed format", "Ձևաչափ"):
            continue
        out_key = key_map.get(key, key)
        facts[out_key] = val

    gate = COURSE_GATE[lang]
    stop = COURSE_STOP[lang]
    sections = []
    courses = []
    in_courses = False
    i = 0
    while i < len(paras):
        style, text = paras[i]
        if style != "Heading 1":
            i += 1
            continue
        if text == gate:
            in_courses = True
            body, i = section_body(paras, i + 1)
            sections.append({"title": text, "paragraphs": body})
            continue
        if in_courses:
            if text in stop:
                in_courses = False
                body, i = section_body(paras, i + 1)
                sections.append({"title": text, "paragraphs": body})
                continue
            body, nxt = section_body(paras, i + 1)
            courses.append({"title": text, "summary": " ".join(body)[:420]})
            i = nxt
            continue
        body, i = section_body(paras, i + 1)
        sections.append({"title": text, "paragraphs": body})

    return {
        "title": title,
        "subtitle": subtitle,
        "intro": intro,
        "facts": facts,
        "sections": sections,
        "courses": courses,
    }


def main():
    if len(sys.argv) != 3 or sys.argv[2] not in ("en", "hy"):
        raise SystemExit(__doc__)
    folder = Path(sys.argv[1])
    lang = sys.argv[2]
    path = find_docx(folder, lang)
    out = extract(Document(path), lang)
    ROOT.mkdir(parents=True, exist_ok=True)
    dest = ROOT / f"{lang}.json"
    dest.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"Wrote {dest} ({len(out['courses'])} courses) <- {path.name}")


if __name__ == "__main__":
    main()
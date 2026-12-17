"""Turn the in-person course Word files into website data.

Usage:  python tools/in-person/import_programs.py <folder with .docx files> <en|hy>

Reads structure (headings, lists, tables and their order), never the wording, so
translated copies import the same way. Writes landing/content/in-person/<program>.<lang>.json
and index.json. Stops with a clear message if a file does not match the pattern.
"""
import json, re, sys
from pathlib import Path
from docx import Document
from docx.table import Table
from docx.text.paragraph import Paragraph

ROOT = Path(__file__).resolve().parents[2] / "landing"
OUT = ROOT / "content" / "in-person"
KEYS = ["explorers-4", "education-4", "education-12", "operations-4", "operations-12",
        "content-4", "content-12", "business-4", "business-12"]


def program_key(name):
    low = name.lower()
    if "track_guide" in low or name.startswith("~$"):
        return None
    weeks = re.search(r"(?<!\d)(4|12)_week", low)
    if not weeks:
        return None
    group = next((g for g in ("education", "operations", "content", "business") if g in low), None)
    return f"{group or 'explorers'}-{weeks.group(1)}"


def clean(text):
    return re.sub(r"\s+", " ", text).strip()


def blocks(doc):
    for child in doc.element.body.iterchildren():
        if child.tag.endswith("}p"):
            p = Paragraph(child, doc)
            if p.text.strip():
                style = p.style.name
                yield ("h1" if style == "Heading 1" else "h2" if style == "Heading 2" else "title" if style == "Title"
                       else "li" if style.startswith("List") else "p"), p
        elif child.tag.endswith("}tbl"):
            yield "table", [[clean(c.text) for c in row.cells] for row in Table(child, doc).rows]


def split_label(p):
    """'For your portfolio  Lesson map' -> 'Lesson map' (the label is the bold run)."""
    plain = "".join(r.text for r in p.runs if not r.bold)
    return clean(plain)


WEEK_MARKER = re.compile(r"^WEEK\s+\d+", re.I)
DAY_HEAD = re.compile(r"^(?:Day|Օր)\s+\d+", re.I)


def is_day_section(head, body):
    return any(k == "h2" for k, _ in body) and bool(DAY_HEAD.match(clean(head.text)))


def project_text(before, front_paras):
    for head, body in before:
        if re.search(r"project|portfolio|պրոյեկտ|պորտֆոլիո", head.text, re.I):
            paras = of(body, "p")
            if paras:
                return paras[0]
    for _, body in before:
        paras = of(body, "p")
        if paras:
            return paras[0]
    return front_paras[0] if front_paras else ""


def work_paragraphs(work_items):
    """Activity text and optional portfolio line; skip week/session markers."""
    paras = [v for k, v in work_items if k == "p"]
    content = [p for p in paras if not WEEK_MARKER.match(clean(p.text))]
    return content


def sections(items, kind):
    out = []
    for k, v in items:
        if k == kind:
            out.append((v, []))
        elif out:
            out[-1][1].append((k, v))
    return out


def of(items, kind):
    return [clean(v.text) if kind != "table" else v for k, v in items if k == kind]


def parse(path, weeks):
    def need(ok, what):
        if not ok:
            raise SystemExit(f"{path.name}: expected {what}. Check that headings, lists and tables follow the English file.")

    items = list(blocks(Document(path)))
    first = next(i for i, (k, _) in enumerate(items) if k == "h1")
    front, h1s = items[:first], sections(items[first:], "h1")
    facts = of(front, "table")
    need(len(facts) == 1 and len(facts[0]) == 8, "one table with eight course facts on the first page")
    before, days, after = [], [], []
    for head, body in h1s:
        if is_day_section(head, body):
            days.append((head, body))
        else:
            (after if days else before).append((head, body))
    need(len(days) == weeks * 2, f"{weeks * 2} day sections, found {len(days)}")
    listed = [b for b in before if of(b[1], "li")]
    need(before and len(listed) >= 1, "a list of learning outcomes near the start")
    tables = [t for _, b in before for t in of(b, "table")]
    glance = next((t for t in tables if t[1][0].isdigit()), None)
    tools = next((t for t in tables if not t[1][0].isdigit()), None)
    need(glance, "the 'weeks at a glance' table")

    out_days = []
    for number, (head, body) in enumerate(days, 1):
        parts = re.split(r"[\u2002\t]+|\s{2,}", head.text.strip(), maxsplit=1)
        need(len(parts) == 2, f"a gap between the day number and the title in '{head.text}'")
        h2 = sections(body, "h2")
        need(len(h2) == 4, f"four parts in day {number}")
        learn, plan, topics, work = (b for _, b in h2)
        schedule = of(plan, "table")
        content = work_paragraphs(work)
        need(schedule and content, f"a schedule and workshop activity in day {number}")
        activity = clean(content[0].text)
        portfolio = ""
        if len(content) >= 2:
            portfolio = split_label(content[1]) or clean(content[1].text)
        out_days.append({"title": clean(parts[1]), "learn": of(learn, "li"), "schedule": schedule[0][1:],
                         "topics": of(topics, "li"), "activity": activity, "portfolio": portfolio})

    bullets = [of(b, "li") for _, b in after if of(b, "li")]
    need(len(bullets) >= 2, "the resources list and the 'what you need' list at the end")
    last = next(i for i, (_, b) in enumerate(after) if of(b, "li") == bullets[1])
    need(len(after) > last + 1, "the certificate text")
    front_paras = of(front, "p")
    need(front_paras, "an introduction on the first page")
    data = {"titles": of(front, "title"), "intro": front_paras[0], "facts": facts[0],
            "project": project_text(before, front_paras), "outcomes": of(listed[0][1], "li"), "days": out_days,
            "resources": bullets[0], "needs": bullets[1], "certificate": " ".join(of(after[last + 1][1], "p"))}
    if tools:
        data["tools"] = tools[1:]
    return data


def main():
    if len(sys.argv) != 3 or sys.argv[2] not in ("en", "hy"):
        raise SystemExit(__doc__)
    lang, found = sys.argv[2], {}
    for path in sorted(Path(sys.argv[1]).rglob("*.docx")):
        hy_file = bool(re.search(r"_HY\.docx$", path.name, re.I))
        if lang == "en" and hy_file:
            continue
        if lang == "hy" and not hy_file:
            continue
        key = program_key(path.name)
        if key and (key not in found or path.stat().st_mtime > found[key].stat().st_mtime):
            found[key] = path
    missing = [k for k in KEYS if k not in found]
    if missing:
        print("Not found (skipped):", ", ".join(missing))
    OUT.mkdir(parents=True, exist_ok=True)
    for key, path in found.items():
        data = parse(path, int(key.split("-")[1]))
        (OUT / f"{key}.{lang}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
        print(f"{key:14} {len(data['days']):2} sessions  <- {path.name}")
    index = {k: {"content": [l for l in ("en", "hy") if (OUT / f"{k}.{l}.json").exists()],
                 "pdf": [l for l in ("en", "hy") if (ROOT / "assets/programs" / f"EUA-AI-{k}-weeks-{l}.pdf").exists()]} for k in KEYS}
    (OUT / "index.json").write_text(json.dumps(index, indent=1) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()

# Gera os PDFs-modelo de public/samples (1 página, Helvetica, sem dependências): um por título de catalog.json.
# FICTÍCIO: trocar pelos arquivos reais do ebook antes de publicar. Rodar da raiz: python scripts/make-samples.py
import json
import os
import textwrap

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "samples")
os.makedirs(OUT, exist_ok=True)


def esc(s):
    return s.replace("\\", "\\\\").replace("(", r"\(").replace(")", r"\)").replace("\u00b7", "-").replace("\u2013", "-").replace("\u00d7", "x")


def pdf(lines):
    y, ops = 760, ["BT"]
    for size, text, font in lines:
        if text:
            ops.append(f"/{font} {size} Tf 1 0 0 1 64 {y:.0f} Tm ({esc(text)}) Tj")
        y -= max(size, 10) * 1.5
    ops.append("ET")
    stream = "\n".join(ops).encode("latin-1")
    objs = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>",
        b"<< /Length %d >>\nstream\n" % len(stream) + stream + b"\nendstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    ]
    out, offs = b"%PDF-1.4\n", []
    for i, o in enumerate(objs, 1):
        offs.append(len(out))
        out += b"%d 0 obj\n" % i + o + b"\nendobj\n"
    x = len(out)
    out += b"xref\n0 %d\n0000000000 65535 f \n" % (len(objs) + 1)
    for o in offs:
        out += b"%010d 00000 n \n" % o
    out += b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objs) + 1, x)
    return out


FOOT = [(0, "", "F1"), (9, "Placeholder file. The real edition replaces it before launch. Ebook Meadow - ebookmeadow.com", "F1")]

files = {
    "zone-7-calendar.pdf": [
        (11, "THE MEADOW PLANTING ALMANAC - PLANTING CALENDAR", "F1"),
        (24, "Zone 7 - Your year, at a glance", "F2"),
        (11, "Last frost Apr 15 - First frost Oct 25 (example dates)", "F1"),
        (0, "", "F1"),
        (12, "Tomatoes: sow indoors Feb-Mar - transplant mid-Apr to May - harvest Jul-Sep", "F1"),
        (12, "Peppers: sow indoors Feb - transplant May - harvest mid-Jul to mid-Oct", "F1"),
        (12, "Lettuce: direct sow Mar to early Apr, and Aug - harvest Apr-May, Sep-Oct", "F1"),
        (12, "Peas: direct sow mid-Feb to Mar - harvest May to mid-Jun", "F1"),
        (12, "Carrots: direct sow Mar, and Jul - harvest Jun, and Oct-Nov", "F1"),
        (12, "Garlic: plant Oct-Nov - harvest Jun to mid-Jul", "F1"),
        (0, "", "F1"),
        (10, "Planting windows are typical ranges. Local weather moves them by a week or two.", "F1"),
    ]
    + FOOT,
}
with open(os.path.join(ROOT, "src", "content", "catalog.json"), encoding="utf-8") as f:
    catalog = json.load(f)
for t in catalog["titles"]:
    chapter, summary, _ = t["chapters"][0]
    files[t["slug"] + ".pdf"] = (
        [(11, t["eyebrow"].upper(), "F1"), (26, t["title"], "F2"), (0, "", "F1")]
        + [(13, line, "F1") for line in textwrap.wrap(t["promise"], 68)]
        + [(0, "", "F1"), (16, "Chapter 1: " + chapter, "F2")]
        + [(12, line, "F1") for line in textwrap.wrap(summary, 76)]
        + [(0, "", "F1"), (13, "In this book", "F2")]
        + [(12, f"{i}. {c[0]}", "F1") for i, c in enumerate(t["chapters"], 1)]
        + FOOT
    )
for name, lines in files.items():
    with open(os.path.join(OUT, name), "wb") as f:
        f.write(pdf(lines))
print(sorted(files))

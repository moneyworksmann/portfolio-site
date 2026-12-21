"""Build the résumé as Word (.docx) and PDF from src/content/resume.json.

  python3 scripts/build_resume.py <variant> <out-stem> [--phone]

--phone adds the number from private-drafts/contact.json (gitignored); the copy
published on the website is built without it. PDF is printed by headless Chrome
from the same content, so the two files never drift apart.
"""
import html, json, subprocess, sys, tempfile
from pathlib import Path
from docx import Document
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, Inches, RGBColor

ROOT = Path(__file__).resolve().parent.parent
R = json.loads((ROOT / "src/content/resume.json").read_text())
variant, stem = sys.argv[1], Path(sys.argv[2])
V = R["variants"][variant]
contact = list(R["contact"])
if "--phone" in sys.argv:
    contact.insert(0, json.loads((ROOT / "private-drafts/contact.json").read_text())["phone"])
projects = [R["projects"][k] for k in V["projects"] if R["projects"][k]["points"]]

FONT, BODY = "Calibri", 10
RIGHT = Inches(7.5)

# ---------- Word ----------
d = Document()
for s in d.sections:
    s.top_margin = s.bottom_margin = Inches(0.5); s.left_margin = s.right_margin = Inches(0.5)
st = d.styles["Normal"]; st.font.name = FONT; st.font.size = Pt(BODY)
st.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
st.paragraph_format.space_after = Pt(0); st.paragraph_format.space_before = Pt(0); st.paragraph_format.line_spacing = 1.0

def para(text="", bold=False, size=None, align=None, after=0, italic=False):
    p = d.add_paragraph(); p.paragraph_format.space_after = Pt(after)
    if align is not None: p.alignment = align
    if text:
        r = p.add_run(text); r.bold = bold; r.italic = italic
        if size: r.font.size = Pt(size)
    return p

def rule(p):
    pPr = p._p.get_or_add_pPr(); b = OxmlElement("w:pBdr"); bt = OxmlElement("w:bottom")
    for k, v in (("w:val", "single"), ("w:sz", "6"), ("w:space", "1"), ("w:color", "444444")): bt.set(qn(k), v)
    b.append(bt); pPr.append(b)

def heading(t):
    p = para(t.upper(), bold=True, size=10.5); p.paragraph_format.space_before = Pt(7); p.paragraph_format.space_after = Pt(3); rule(p)

def row(left, right, bold=True, italic=False):
    p = para(); p.paragraph_format.tab_stops.add_tab_stop(RIGHT, WD_TAB_ALIGNMENT.RIGHT)
    a = p.add_run(left); a.bold = bold; a.italic = italic
    b = p.add_run("\t" + right); b.italic = italic and not bold
    return p

def bullet(t):
    p = d.add_paragraph(style="List Bullet"); p.paragraph_format.space_after = Pt(1)
    p.paragraph_format.left_indent = Inches(0.22); p.add_run(t)

from docx.enum.text import WD_ALIGN_PARAGRAPH
para(R["name"], bold=True, size=18, align=WD_ALIGN_PARAGRAPH.CENTER)
para("  |  ".join(contact), size=9.5, align=WD_ALIGN_PARAGRAPH.CENTER, after=2)

heading("Education")
for e in R["education"]:
    row(e["school"], e["where"]); row(e["degree"], e["when"], bold=False, italic=True)
p = para(); r = p.add_run("Coursework: "); r.bold = True; p.add_run(R["coursework"])

heading("Experience")
for e in R["experience"]:
    row(e["org"], e["when"]); row(e["role"], e["where"], bold=False, italic=True)
    for x in e["points"]: bullet(x)

heading("Projects")
for pj in projects:
    p = para(); p.paragraph_format.tab_stops.add_tab_stop(RIGHT, WD_TAB_ALIGNMENT.RIGHT)
    a = p.add_run(pj["title"]); a.bold = True
    b = p.add_run(" | " + pj["stack"]); b.italic = True; b.font.size = Pt(9.5)
    c = p.add_run("\t" + pj["when"]); c.bold = True
    for x in pj["points"]: bullet(x)

heading("Skills")
for k, s in V["skills"]:
    p = para(); r = p.add_run(f"{k}: "); r.bold = True; p.add_run(s)

docx_path = stem.with_suffix(".docx"); d.save(docx_path)

# ---------- PDF (HTML printed by Chrome) ----------
e = html.escape
def hrow(l, r, cls=""): return f'<div class="row {cls}"><span>{e(l)}</span><span>{e(r)}</span></div>'
parts = [f'<h1>{e(R["name"])}</h1><p class="c">{"&nbsp;&nbsp;|&nbsp;&nbsp;".join(e(c) for c in contact)}</p>']
parts.append("<h2>Education</h2>")
for ed in R["education"]: parts += [hrow(ed["school"], ed["where"], "b"), hrow(ed["degree"], ed["when"], "i")]
parts.append(f'<p><b>Coursework:</b> {e(R["coursework"])}</p><h2>Experience</h2>')
for ex in R["experience"]:
    parts += [hrow(ex["org"], ex["when"], "b"), hrow(ex["role"], ex["where"], "i"), "<ul>" + "".join(f"<li>{e(x)}</li>" for x in ex["points"]) + "</ul>"]
parts.append("<h2>Projects</h2>")
for pj in projects:
    parts += [f'<div class="row"><span><b>{e(pj["title"])}</b> <span class="i s">| {e(pj["stack"])}</span></span><b>{e(pj["when"])}</b></div>', "<ul>" + "".join(f"<li>{e(x)}</li>" for x in pj["points"]) + "</ul>"]
parts.append("<h2>Skills</h2>" + "".join(f"<p><b>{e(k)}:</b> {e(s)}</p>" for k, s in V["skills"]))
css = """@page{size:letter;margin:0.5in}body{font-family:Calibri,Carlito,'Helvetica Neue',Arial,sans-serif;font-size:10pt;line-height:1.17;color:#111;margin:0}
h1{font-size:18pt;text-align:center;margin:0}.c{text-align:center;font-size:9.5pt;margin:2pt 0 2pt}
h2{font-size:10.5pt;text-transform:uppercase;border-bottom:1px solid #444;margin:7pt 0 3pt;padding-bottom:1pt}
.row{display:flex;justify-content:space-between;gap:12pt}.b{font-weight:700}.i{font-style:italic}.s{font-size:9.5pt}
p{margin:0}ul{margin:1pt 0 3pt;padding-left:16pt}li{margin:0 0 1pt}"""
with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False) as f:
    f.write(f"<!doctype html><meta charset=utf-8><style>{css}</style>{''.join(parts)}"); tmp = f.name
pdf_path = stem.with_suffix(".pdf")
chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
subprocess.run([chrome, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", f"--print-to-pdf={pdf_path}", f"file://{tmp}"],
               check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print(docx_path, pdf_path)

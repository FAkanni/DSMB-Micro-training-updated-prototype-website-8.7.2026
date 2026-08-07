from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT, WD_TABLE_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

OUT = "Document_Creation_Request_Form.docx"
NAVY = "17365D"
BLUE = "2E75B6"
PALE = "EAF2F8"
GRAY = "5B6573"
LIGHT = "F4F6F8"
WHITE = "FFFFFF"


def font(run, size=10.5, bold=False, color="20262E", italic=False):
    run.font.name = "Arial"
    run._element.get_or_add_rPr().rFonts.set(qn("w:ascii"), "Arial")
    run._element.get_or_add_rPr().rFonts.set(qn("w:hAnsi"), "Arial")
    run.font.size = Pt(size)
    run.bold = bold
    run.italic = italic
    run.font.color.rgb = RGBColor.from_string(color)


def shade(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def margins(cell, top=100, start=120, bottom=100, end=120):
    tc = cell._tc.get_or_add_tcPr()
    tc_mar = tc.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc.append(tc_mar)
    for edge, val in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = tc_mar.find(qn(f"w:{edge}"))
        if node is None:
            node = OxmlElement(f"w:{edge}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")


def borders(table, color="C9D2DC", size="6"):
    tbl_pr = table._tbl.tblPr
    tb = tbl_pr.first_child_found_in("w:tblBorders")
    if tb is None:
        tb = OxmlElement("w:tblBorders")
        tbl_pr.append(tb)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        el = OxmlElement(f"w:{edge}")
        el.set(qn("w:val"), "single")
        el.set(qn("w:sz"), size)
        el.set(qn("w:color"), color)
        tb.append(el)


def set_table_widths(table, widths):
    table.autofit = False
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    grid = table._tbl.tblGrid
    for child in list(grid):
        grid.remove(child)
    for width in widths:
        col = OxmlElement("w:gridCol")
        col.set(qn("w:w"), str(width))
        grid.append(col)
    total = sum(widths)
    tbl_pr = table._tbl.tblPr
    tbl_w = tbl_pr.first_child_found_in("w:tblW")
    tbl_w.set(qn("w:w"), str(total))
    tbl_w.set(qn("w:type"), "dxa")
    ind = tbl_pr.first_child_found_in("w:tblInd")
    if ind is None:
        ind = OxmlElement("w:tblInd")
        tbl_pr.append(ind)
    ind.set(qn("w:w"), "120")
    ind.set(qn("w:type"), "dxa")
    for row in table.rows:
        for cell, width in zip(row.cells, widths):
            tcw = cell._tc.get_or_add_tcPr().first_child_found_in("w:tcW")
            tcw.set(qn("w:w"), str(width))
            tcw.set(qn("w:type"), "dxa")


def label(cell, text):
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(0)
    font(p.add_run(text), 9, True, NAVY)


def field(cell, token, hint=None, lines=1):
    p = cell.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(2)
    if hint:
        font(p.add_run(hint + "\n"), 8.5, False, GRAY, True)
    font(p.add_run("{{" + token + "}}"), 10.5, False, "404850")
    for _ in range(lines - 1):
        p.add_run("\n ")


def section_band(doc, number, title, instruction):
    t = doc.add_table(rows=1, cols=1)
    set_table_widths(t, [9360])
    c = t.cell(0, 0)
    shade(c, NAVY)
    margins(c, 95, 150, 95, 150)
    p = c.paragraphs[0]
    p.paragraph_format.space_after = Pt(0)
    font(p.add_run(f"{number}  {title}"), 11.5, True, WHITE)
    p2 = doc.add_paragraph()
    p2.paragraph_format.space_before = Pt(4)
    p2.paragraph_format.space_after = Pt(6)
    font(p2.add_run(instruction), 8.8, False, GRAY, True)


def two_field_row(doc, left, right):
    t = doc.add_table(rows=1, cols=2)
    set_table_widths(t, [4680, 4680])
    borders(t)
    for c, (lab, tok, hint) in zip(t.rows[0].cells, (left, right)):
        margins(c)
        label(c, lab)
        field(c, tok, hint)
    return t


doc = Document()
sec = doc.sections[0]
sec.top_margin = Inches(0.65)
sec.bottom_margin = Inches(0.65)
sec.left_margin = Inches(1)
sec.right_margin = Inches(1)
sec.header_distance = Inches(0.35)
sec.footer_distance = Inches(0.35)

styles = doc.styles
normal = styles["Normal"]
normal.font.name = "Arial"
normal._element.rPr.rFonts.set(qn("w:ascii"), "Arial")
normal._element.rPr.rFonts.set(qn("w:hAnsi"), "Arial")
normal.font.size = Pt(10.5)
normal.paragraph_format.space_after = Pt(6)
normal.paragraph_format.line_spacing = 1.1
for name, size, color, before, after in [
    ("Title", 24, NAVY, 0, 4),
    ("Subtitle", 11, GRAY, 0, 12),
    ("Heading 1", 16, BLUE, 16, 8),
    ("Heading 2", 13, BLUE, 12, 6),
    ("Heading 3", 12, NAVY, 8, 4),
]:
    s = styles[name]
    s.font.name = "Arial"
    s._element.rPr.rFonts.set(qn("w:ascii"), "Arial")
    s._element.rPr.rFonts.set(qn("w:hAnsi"), "Arial")
    s.font.size = Pt(size)
    s.font.color.rgb = RGBColor.from_string(color)
    s.font.bold = name != "Subtitle"
    s.paragraph_format.space_before = Pt(before)
    s.paragraph_format.space_after = Pt(after)

header = sec.header
hp = header.paragraphs[0]
hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
font(hp.add_run("DOCUMENT SERVICES  |  REQUEST INTAKE"), 8, True, GRAY)

footer = sec.footer
fp = footer.paragraphs[0]
fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
font(fp.add_run("Complete all required fields before submitting this request."), 8, False, GRAY)

p = doc.add_paragraph(style="Title")
p.add_run("Document Creation Request Form")
p = doc.add_paragraph(style="Subtitle")
p.add_run("Use this form to provide the information and source materials needed to plan, draft, and deliver your document.")

note = doc.add_table(rows=1, cols=1)
set_table_widths(note, [9360])
c = note.cell(0, 0)
shade(c, PALE)
margins(c, 110, 150, 110, 150)
p = c.paragraphs[0]
font(p.add_run("Before you submit: "), 9.5, True, NAVY)
font(p.add_run("Attach all available reference materials and confirm the deadline with the person or office receiving the final document."), 9.5)

section_band(doc, "1", "REQUESTER INFORMATION", "Tell us who is making the request and how to reach them.")
two_field_row(doc, ("Requester name *", "REQUESTER_NAME", None), ("Department / team", "DEPARTMENT", None))
two_field_row(doc, ("Email address *", "EMAIL", None), ("Phone / preferred contact", "PHONE", None))

section_band(doc, "2", "DOCUMENT OVERVIEW", "Describe what you need and why. Specific answers help reduce revisions.")
two_field_row(doc, ("Working document title *", "DOCUMENT_TITLE", None), ("Document type / format", "DOCUMENT_TYPE", "Examples: report, SOP, brief, guide, letter"))
t = doc.add_table(rows=1, cols=1)
set_table_widths(t, [9360]); borders(t)
c = t.cell(0, 0); margins(c); label(c, "Description of the document *")
field(c, "DOCUMENT_DESCRIPTION", "What should be created? Include the topic, scope, major sections, and any required content.", 4)
t = doc.add_table(rows=1, cols=1)
set_table_widths(t, [9360]); borders(t)
c = t.cell(0, 0); margins(c); label(c, "Purpose and intended outcome *")
field(c, "DOCUMENT_PURPOSE", "What should this document accomplish? What should the reader know, decide, approve, or do?", 4)
two_field_row(doc, ("Primary audience *", "PRIMARY_AUDIENCE", "Who will read or use it?"), ("Desired tone / style", "TONE_STYLE", "Examples: formal, plain-language, technical"))

doc.add_page_break()
section_band(doc, "3", "SUBJECT-MATTER EXPERTS & REVIEWERS", "List the people who can validate content or provide required approvals.")
t = doc.add_table(rows=4, cols=4)
set_table_widths(t, [2340, 2340, 2340, 2340]); borders(t)
headers = ["Name *", "Role / expertise", "Email / phone", "Review responsibility"]
for i, txt in enumerate(headers):
    c = t.cell(0, i); shade(c, LIGHT); margins(c)
    p = c.paragraphs[0]; p.alignment = WD_ALIGN_PARAGRAPH.CENTER; font(p.add_run(txt), 9, True, NAVY)
for r in range(1, 4):
    for col, tok in enumerate(("SME_NAME", "SME_ROLE", "SME_CONTACT", "SME_REVIEW")):
        c = t.cell(r, col); margins(c, 130, 100, 130, 100); c.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        font(c.paragraphs[0].add_run("{{" + tok + str(r) + "}}"), 9.2, False, "404850")

section_band(doc, "4", "DEADLINE & DELIVERY", "Provide the committed due date, recipient, and delivery expectations.")
two_field_row(doc, ("Final document due date *", "DUE_DATE", "Month / day / year"), ("Due time / time zone", "DUE_TIME", None))
two_field_row(doc, ("Due to — name *", "DUE_TO_NAME", None), ("Organization / office", "DUE_TO_ORG", None))
two_field_row(doc, ("Recipient email / delivery location", "DUE_TO_CONTACT", None), ("Required delivery format", "DELIVERY_FORMAT", "Examples: Word, PDF, print, email"))
two_field_row(doc, ("Draft review date", "DRAFT_REVIEW_DATE", "If applicable"), ("Final approver", "FINAL_APPROVER", "If different from recipient"))

section_band(doc, "5", "REFERENCE DOCUMENTS", "Attach relevant files or provide accessible links. Add more rows if needed.")
t = doc.add_table(rows=5, cols=4)
set_table_widths(t, [2700, 1800, 3360, 1500]); borders(t)
headers = ["File name / document title *", "Version / date", "How it should be used", "Attached or linked?"]
for i, txt in enumerate(headers):
    c = t.cell(0, i); shade(c, LIGHT); margins(c)
    p = c.paragraphs[0]; p.alignment = WD_ALIGN_PARAGRAPH.CENTER; font(p.add_run(txt), 8.7, True, NAVY)
for r in range(1, 5):
    for col, tok in enumerate(("REF_TITLE", "REF_VERSION", "REF_USE", "REF_LOCATION")):
        c = t.cell(r, col); margins(c, 125, 90, 125, 90); c.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        font(c.paragraphs[0].add_run("{{" + tok + str(r) + "}}"), 8.8, False, "404850")

doc.add_page_break()
section_band(doc, "6", "REQUIREMENTS & CONSTRAINTS", "Capture anything that could affect content, review, or delivery.")
t = doc.add_table(rows=1, cols=1)
set_table_widths(t, [9360]); borders(t)
c = t.cell(0, 0); margins(c); label(c, "Required content, template, branding, accessibility, or compliance needs")
field(c, "REQUIREMENTS", "Note mandatory language, citations, confidentiality, approvals, formatting standards, or other constraints.", 5)
t = doc.add_table(rows=1, cols=1)
set_table_widths(t, [9360]); borders(t)
c = t.cell(0, 0); margins(c); label(c, "Additional context or special instructions")
field(c, "ADDITIONAL_NOTES", None, 5)

section_band(doc, "7", "REQUESTER CONFIRMATION", "Confirm the request is ready for document development.")
checks = [
    "☐ I have described the document, its purpose, and its intended audience.",
    "☐ I have identified the subject-matter experts and approvers.",
    "☐ I have attached or linked the available reference documents.",
    "☐ I have confirmed the deadline and the person or office to whom it is due.",
]
for text in checks:
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.12)
    p.paragraph_format.space_after = Pt(5)
    font(p.add_run(text), 10)
two_field_row(doc, ("Requester signature / typed name *", "REQUESTER_SIGNATURE", None), ("Submission date *", "SUBMISSION_DATE", None))

p = doc.add_paragraph()
p.paragraph_format.space_before = Pt(10)
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
font(p.add_run("Thank you. A complete request helps us produce a stronger document on schedule."), 9, True, NAVY)

doc.save(OUT)
print(OUT)

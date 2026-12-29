#!/usr/bin/env python3
"""Build resume.pdf, the ATS-friendly one-page resume for the portfolio.

Run from the repository root:

    python3 tools/make-resume.py

Needs reportlab (pip install reportlab). The PDF is A4, one column, plain
selectable text, with clickable links. It uses Arial when installed, otherwise
Liberation Sans (metric-compatible with Arial) or the PDF base Helvetica.

Keep the facts here in line with the portfolio README ("Project facts") and
the project repositories. Rebuild and check the page count after every edit:

    pdfinfo resume.pdf | grep Pages
    pdftotext -layout resume.pdf - | head -40
"""

from pathlib import Path

from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "resume.pdf"

INK = "#111111"
MUTED = "#333333"
LINK = "#0b3d66"

# Register a standard sans-serif face. Arial first, then its metric-compatible
# open equivalent, then Helvetica (a PDF base font, no embedding needed).
FONT_DIRS = [
    "/usr/share/fonts/truetype/msttcorefonts",
    "/usr/share/fonts/truetype/msttcorefonts/ttf",
    "/usr/share/fonts/truetype/liberation",
    "/usr/share/fonts/liberation",
    "/Library/Fonts",
    "/System/Library/Fonts/Supplemental",
    "C:/Windows/Fonts",
]
FONT_FILES = {
    "Arial": ("Arial.ttf", "Arial Bold.ttf"),
    "LiberationSans": ("LiberationSans-Regular.ttf", "LiberationSans-Bold.ttf"),
}


def register_fonts():
    for family, (regular, bold) in FONT_FILES.items():
        for folder in FONT_DIRS:
            reg = Path(folder) / regular
            bld = Path(folder) / bold
            if reg.exists() and bld.exists():
                pdfmetrics.registerFont(TTFont(family, str(reg)))
                pdfmetrics.registerFont(TTFont(family + "-Bold", str(bld)))
                return family, family + "-Bold"
    return "Helvetica", "Helvetica-Bold"


REGULAR, BOLD = register_fonts()

BODY_SIZE = 10.5
LEADING = 13.4

name_style = ParagraphStyle(
    "Name", fontName=BOLD, fontSize=17, leading=20, textColor=INK, spaceAfter=3
)
contact_style = ParagraphStyle(
    "Contact", fontName=REGULAR, fontSize=10, leading=12.8, textColor=INK
)
role_style = ParagraphStyle(
    "Role", fontName=BOLD, fontSize=10.5, leading=13.4, textColor=INK, spaceBefore=3
)
heading_style = ParagraphStyle(
    "Heading", fontName=BOLD, fontSize=11.2, leading=13.6, textColor=INK,
    spaceBefore=11, spaceAfter=2,
)
body_style = ParagraphStyle(
    "Body", fontName=REGULAR, fontSize=BODY_SIZE, leading=LEADING, textColor=INK
)
entry_style = ParagraphStyle(
    "Entry", fontName=BOLD, fontSize=BODY_SIZE, leading=LEADING, textColor=INK,
    spaceBefore=7,
)
tech_style = ParagraphStyle(
    "Tech", fontName=REGULAR, fontSize=9.6, leading=12.2, textColor=MUTED
)
bullet_style = ParagraphStyle(
    "Bullet", parent=body_style, leftIndent=11, bulletIndent=1, spaceBefore=0,
    bulletFontName=REGULAR, bulletFontSize=BODY_SIZE,
)


def link(url, text=None):
    return '<a href="%s" color="%s">%s</a>' % (url, LINK, text or url)


def esc(text):
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def heading(text):
    return Paragraph(text, heading_style)


def bullets(items):
    return [Paragraph(esc(t), bullet_style, bulletText="\u2022") for t in items]


LINKEDIN = "https://www.linkedin.com/in/muhammad-ameen-k-2400183aa/"
GITHUB = "https://github.com/m-ameen-k"
PORTFOLIO = "https://m-ameen-k.github.io/my_portfolio/"


def build_story():
    story = []

    story.append(Paragraph("Muhammed Ameen K", name_style))
    story.append(Paragraph(
        "Kozhikode, Kerala, India | +91 7510313630 | ameenkariot@gmail.com",
        contact_style,
    ))
    story.append(Paragraph("LinkedIn: " + link(LINKEDIN), contact_style))
    story.append(Paragraph(
        "GitHub: " + link(GITHUB) + " | Portfolio: " + link(PORTFOLIO),
        contact_style,
    ))
    story.append(Paragraph("Target role: Forward Deployed Engineer", role_style))

    story.append(heading("Summary"))
    story.append(Paragraph(
        "Computer Science student who builds working, offline-first software for "
        "real users, with hands-on Flutter, Kotlin and JavaScript/Node work; focus "
        "on understanding user problems and shipping tools that solve them.",
        body_style,
    ))

    story.append(heading("Education"))
    story.append(Paragraph(
        "<b>University of the People</b> \u2014 BSc in Computer Science (in progress)",
        body_style,
    ))
    story.append(Paragraph(
        "GPA: 3.84 | Credits completed: 39 of 120 | Current term: AY2027-T2",
        body_style,
    ))
    story.append(Paragraph(
        "Relevant coursework (in progress): CS 1111 Introduction to Computer "
        "Science; ENGL 1102 English Composition 2",
        body_style,
    ))

    story.append(heading("Projects"))

    projects = [
        (
            "Fara'id Pro \u2014 Islamic inheritance calculator for the web (Shafi'i school)",
            "HTML, CSS, JavaScript",
            [
                "Shafi'i inheritance calculator with blocking, Awl, Radd, correction and selected advanced cases.",
                "Exact fraction results with a step-by-step explanation; interface in English, Arabic and Malayalam.",
                "Calculates a case only when every rule it needs is in the rule set; stops on unsupported or uncertain input.",
            ],
        ),
        (
            "Deeds \u2014 Offline prayer and habit tracker for Android",
            "Flutter, Dart, SQLite",
            [
                "Flutter app for Android with daily prayers, deeds with targets, streaks, challenges, adhkar and Hijri dates, in English, Arabic and Malayalam.",
                "Local SQLite database on the phone; no account, no ads and no network calls.",
                "38 tests pass with flutter test.",
            ],
        ),
        (
            "WireMirror \u2014 Screen mirror from Android phone to Android TV (work in progress)",
            "Kotlin, Android, Android TV, MediaProjection, MediaCodec, UDP",
            [
                "Phone sender and Android TV receiver share one protocol module; MediaProjection capture, H.264 with MediaCodec, app audio with AudioPlaybackCapture, UDP with resends.",
                "USB, Wi-Fi and Auto link modes; with USB tethering on, the phone finds the TV by itself.",
                "55 protocol unit tests pass; emulator test rig: 87 ms average and 305 ms worst over 940 frames (1280x720, 30 fps, 4 Mbps).",
            ],
        ),
        (
            "Baith Al Hikma \u2014 Library desk web app for a college library",
            "HTML, CSS, JavaScript, Node.js, SQLite",
            [
                "Offline-first library desk: dashboard, book catalogue, members, checkouts, CSV import and export, undo and backups.",
                "Local Node server with SQLite (node:sqlite) so two staff PCs share one dataset.",
                "130 tests pass with npm test.",
            ],
        ),
    ]

    for title, tech, items in projects:
        story.append(Paragraph(esc(title), entry_style))
        story.append(Paragraph("Technologies: " + esc(tech), tech_style))
        story.extend(bullets(items))

    story.append(heading("Skills"))
    for line in [
        "<b>Front end:</b> HTML, CSS, JavaScript",
        "<b>Back end:</b> Node.js, SQLite, Python basics",
        "<b>Mobile:</b> Flutter, Dart, Kotlin, Android, Android TV",
        "<b>Tools:</b> Git, GitHub, Linux, Gradle, adb",
    ]:
        story.append(Paragraph(line, body_style))

    return story


def main():
    doc = SimpleDocTemplate(
        str(OUT),
        pagesize=A4,
        leftMargin=0.6 * inch,
        rightMargin=0.6 * inch,
        topMargin=0.5 * inch,
        bottomMargin=0.45 * inch,
        title="Muhammed Ameen K - Resume",
        author="Muhammed Ameen K",
        subject="Forward Deployed Engineer - resume",
        creator="tools/make-resume.py",
    )
    doc.build(build_story())
    print("Wrote %s (font: %s)" % (OUT, REGULAR))


if __name__ == "__main__":
    main()

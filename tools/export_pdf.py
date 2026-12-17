# /// script
# requires-python = ">=3.11"
# dependencies = ["playwright", "pymupdf>=1.24", "fonttools[woff]"]
# ///
"""Export the Korean A4 edition with Chrome. Run with uv run tools/export_pdf.py."""
from pathlib import Path
from tempfile import TemporaryDirectory

import pymupdf
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
FONTS = ROOT / "assets/fonts"
BOOKMARKS = [
    ("ikmsRAG", 1),
    ("이지온(EZON)", 2),
    ("SecuOps", 2),
    ("CALPAS AIDL", 3),
    ("지니티처 · 지니클래스", 3),
    ("AI Essay Assist", 3),
    ("육군 공보 sLM 분석 플랫폼", 4),
    ("SONA.AI", 5),
    ("연구", 5),
    ("소개", 5),
]


def print_faces(temp):
    """Use static instances so Chrome can embed searchable TrueType outlines."""
    rules = []
    for family, source in (("YangPrint", "portrait-kr"), ("SchibstedPrint", "schibsted-grotesk-latin")):
        with TTFont(FONTS / f"{source}.woff2") as variable:
            for weight in (400, 500, 600, 700, 800):
                try:
                    font = instantiateVariableFont(variable, {"wght": weight}, updateFontNames=True)
                except ValueError:
                    font = instantiateVariableFont(variable, {"wght": weight})
                dest = temp / f"{family}{weight}.ttf"
                font.flavor = None
                font.save(dest)
                rules.append(
                    f'@font-face{{font-family:"{family}";font-weight:{weight};'
                    f'src:url("{dest.as_uri()}") format("truetype")}}'
                )
    rules.append("""
        :root { font-family: "YangPrint", sans-serif; --latin: "SchibstedPrint", "YangPrint", sans-serif; }
        @page {
            @bottom-left { font-family: "YangPrint", sans-serif; }
            @bottom-right { font-family: "SchibstedPrint", sans-serif; }
        }
    """)
    return "\n".join(rules)


def render(temp):
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome")
        page = browser.new_page(locale="ko-KR", viewport={"width": 1440, "height": 900})
        page.goto((ROOT / "index.html").as_uri())
        page.emulate_media(media="print")
        page.add_style_tag(content=print_faces(temp))
        page.evaluate("""async () => {
            window.dispatchEvent(new Event('beforeprint'));
            const images = Array.from(document.images);
            for (const image of images) image.loading = 'eager';
            await Promise.all(images.map(image => image.decode()));
            await document.fonts.ready;
        }""")
        if page.locator("details[open]").count() != 8 or not page.locator("#dots").is_visible():
            raise ValueError("The portrait and all eight projects must be visible")
        output = page.pdf(print_background=True, prefer_css_page_size=True, tagged=True)
        browser.close()
        return output


def publish(data):
    with pymupdf.open(stream=data, filetype="pdf") as doc:
        if len(doc) != 5 or len(doc[3].get_images()) < 4:
            raise ValueError(f"Expected five A4 pages (got {len(doc)}) with all four illustrations on page four")
        toc = [[1, "양준석 · 풀스택 AI 엔지니어", 1, 0]]
        for title, number in BOOKMARKS:
            hits = doc[number - 1].search_for(title)
            if not hits:
                raise ValueError(f"Missing heading on page {number}: {title}")
            toc.append([2, title, number, max(0, hits[0].y0 - 24)])
        doc.set_toc(toc, collapse=0)
        doc.set_metadata({
            **doc.metadata,
            "creator": "HTML · Chromium",
            "author": "양준석 · Junseok Yang",
            "subject": "AI 서비스 개발 프로젝트 8건과 IEEE ACII 2026 연구",
        })
        links = [link["uri"] for page in doc for link in page.get_links() if "uri" in link]
        if any(not url.startswith(("https://", "mailto:")) for url in links):
            raise ValueError("Never publish local file links")
        if "https://ieeexplore.ieee.org/document/11799221/" not in links:
            raise ValueError("Missing IEEE article link")
        if not {1, 2, 3, 4}.issubset(link.get("page") for link in doc[0].get_links()):
            raise ValueError("Check the table of contents on page one")
        result = doc.tobytes(garbage=3, deflate=True)
    for destination in ("portfolio.pdf", "verification/portfolio.pdf"):
        (ROOT / destination).write_bytes(result)


if __name__ == "__main__":
    with TemporaryDirectory() as folder:
        publish(render(Path(folder)))

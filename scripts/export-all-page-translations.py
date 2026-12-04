import json
import re
import subprocess
import urllib.request
import zipfile
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter


BASE_URL = "http://localhost:3000"
ROOT = Path(__file__).resolve().parents[1]
OUTPUT_ROOT = ROOT / "translation-review"
PAGES_DIR = OUTPUT_ROOT / "pages"
TARGET_TAGS = {
    "h1", "h2", "h3", "h4", "h5", "h6", "p", "blockquote", "figcaption",
    "label", "button", "a", "li", "dt", "dd", "legend", "option",
}
SPAN_CLASS_HINTS = (
    "title", "tag", "eyebrow", "category", "label", "subtitle", "date", "badge",
    "caption", "meta", "price", "name", "kicker", "overline", "text",
)
SKIP_TAGS = {"script", "style", "svg", "path", "source", "template"}
SPACE_RE = re.compile(r"\s+")


class Node:
    def __init__(self, tag, attrs=None, parent=None):
        self.tag = tag
        self.attrs = dict(attrs or [])
        self.parent = parent
        self.children = []

    def text(self):
        parts = []
        for child in self.children:
            parts.append(child if isinstance(child, str) else child.text())
        return clean_text(" ".join(parts))


class TreeParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("document")
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.stack[-1])
        self.stack[-1].children.append(node)
        if tag not in {"meta", "link", "img", "input", "br", "hr", "source", "area", "base", "embed", "param", "track", "wbr"}:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(Node(tag, attrs, self.stack[-1]))

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                self.stack = self.stack[:index]
                return

    def handle_data(self, data):
        if data.strip():
            self.stack[-1].children.append(data)


def clean_text(value):
    return SPACE_RE.sub(" ", (value or "")).strip()


def first_node(node, tag):
    if node.tag == tag:
        return node
    for child in node.children:
        if isinstance(child, Node):
            found = first_node(child, tag)
            if found:
                return found
    return None


def descendants(node):
    for child in node.children:
        if isinstance(child, Node):
            yield child
            yield from descendants(child)


def node_path(node, root):
    parts = []
    current = node
    while current is not None and current is not root:
        siblings = [
            child for child in current.parent.children
            if isinstance(child, Node) and child.tag == current.tag
        ]
        index = siblings.index(current) + 1
        stable_class = clean_text(current.attrs.get("class", "")).split(" ")[0]
        class_part = f".{stable_class}" if stable_class else ""
        parts.append(f"{current.tag}{class_part}[{index}]")
        current = current.parent
    return "/".join(reversed(parts))


def section_name(node, root):
    current = node
    while current is not None and current is not root:
        if current.tag in {"section", "article", "form"}:
            return (
                current.attrs.get("id")
                or clean_text(current.attrs.get("class", "")).split(" ")[0]
                or current.tag
            )
        current = current.parent
    return "main"


def has_block_target_descendant(node):
    return any(
        child.tag in TARGET_TAGS - {"a", "li", "button"}
        for child in descendants(node)
    )


def extract_html(html):
    parser = TreeParser()
    parser.feed(html)
    main = first_node(parser.root, "main")
    if not main:
        raise RuntimeError("Sayfada <main> bulunamadı")

    entries = []

    title = first_node(parser.root, "title")
    if title and title.text():
        entries.append(("head/title", title.text(), "SEO", "Title"))

    for node in descendants(parser.root):
        if node.tag == "meta" and node.attrs.get("name") == "description":
            description = clean_text(node.attrs.get("content"))
            if description:
                entries.append(("head/description", description, "SEO", "Description"))
            break

    def add(key, text, node, content_type):
        text = clean_text(text)
        if text and text not in {"×", "−", "+"}:
            entries.append((key, text, section_name(node, main), content_type))

    for node in descendants(main):
        if node.tag in SKIP_TAGS or any(
            ancestor.tag in SKIP_TAGS
            for ancestor in ancestor_nodes(node, main)
        ):
            continue

        path = node_path(node, main)
        classes = clean_text(node.attrs.get("class", "")).lower()

        if node.tag in TARGET_TAGS:
            if node.tag not in {"a", "li"} or not has_block_target_descendant(node):
                add(path, node.text(), node, content_type_for(node))
        elif node.tag == "span" and any(hint in classes for hint in SPAN_CLASS_HINTS):
            if not has_block_target_descendant(node):
                add(path, node.text(), node, "Inline text")

        if node.tag == "img" and clean_text(node.attrs.get("alt")):
            add(f"{path}@alt", node.attrs["alt"], node, "Image alt")
        if node.tag in {"input", "textarea"} and clean_text(node.attrs.get("placeholder")):
            add(f"{path}@placeholder", node.attrs["placeholder"], node, "Placeholder")
        if node.tag in {"section", "form", "nav", "input", "textarea"} and clean_text(node.attrs.get("aria-label")):
            add(f"{path}@aria-label", node.attrs["aria-label"], node, "Accessibility label")

    deduped = []
    seen = set()
    for entry in entries:
        marker = (entry[0], entry[1])
        if marker not in seen:
            seen.add(marker)
            deduped.append(entry)
    return deduped


def ancestor_nodes(node, root):
    current = node.parent
    while current is not None and current is not root:
        yield current
        current = current.parent


def content_type_for(node):
    if node.tag.startswith("h"):
        return "Heading"
    return {
        "p": "Body",
        "blockquote": "Quote",
        "figcaption": "Caption",
        "label": "Form label",
        "button": "Button",
        "a": "Link / CTA",
        "li": "List item",
        "dt": "Definition title",
        "dd": "Definition",
        "legend": "Form legend",
        "option": "Option",
    }.get(node.tag, "Text")


def fetch(path):
    request = urllib.request.Request(
        f"{BASE_URL}{path}",
        headers={"User-Agent": "Kaya-Translation-Exporter/1.0"},
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        if response.status != 200:
            raise RuntimeError(f"{path}: HTTP {response.status}")
        return response.read().decode("utf-8")


def route_manifest():
    command = """
      import('./lib/route-manifest.js').then((m) => {
        console.log(JSON.stringify({
          routes: m.ROUTES,
          enOnly: m.EN_ONLY_ROUTES,
          blogs: m.BLOG_ROUTES
        }));
      });
    """
    output = subprocess.check_output(
        ["node", "--input-type=module", "-e", command],
        cwd=ROOT,
        text=True,
    )
    return json.loads(output)


def pair_entries(en_entries, tr_entries):
    en_by_key = defaultdict(list)
    tr_by_key = defaultdict(list)
    ordered_keys = []

    for entry in en_entries:
        if entry[0] not in en_by_key and entry[0] not in ordered_keys:
            ordered_keys.append(entry[0])
        en_by_key[entry[0]].append(entry)
    for entry in tr_entries:
        if entry[0] not in en_by_key and entry[0] not in ordered_keys:
            ordered_keys.append(entry[0])
        tr_by_key[entry[0]].append(entry)

    rows = []
    for key in ordered_keys:
        en_values = en_by_key.get(key, [])
        tr_values = tr_by_key.get(key, [])
        for index in range(max(len(en_values), len(tr_values))):
            en = en_values[index] if index < len(en_values) else None
            tr = tr_values[index] if index < len(tr_values) else None
            basis = en or tr
            rows.append((
                en[1] if en else "",
                tr[1] if tr else "",
                basis[2],
                basis[3],
                key,
                "",
            ))
    return rows


def apply_sheet_style(sheet):
    header_fill = PatternFill("solid", fgColor="0A2340")
    for cell in sheet[1]:
        cell.fill = header_fill
        cell.font = Font(color="FFFFFF", bold=True)
        cell.alignment = Alignment(horizontal="center", vertical="center")
    widths = [58, 58, 24, 18, 46, 32]
    for index, width in enumerate(widths, start=1):
        sheet.column_dimensions[get_column_letter(index)].width = width
    for row in sheet.iter_rows(min_row=2):
        for cell in row:
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    sheet.freeze_panes = "A2"
    sheet.auto_filter.ref = sheet.dimensions
    sheet.row_dimensions[1].height = 24


def write_page_workbook(output, key, en_path, tr_path, rows):
    workbook = Workbook()
    sheet = workbook.active
    sheet.title = "Çeviri Karşılaştırması"
    sheet.append(["EN", "TR", "Bölüm", "İçerik türü", "DOM kaynağı", "Kontrol notu"])
    for row in rows:
        sheet.append(row)
    apply_sheet_style(sheet)

    scope = workbook.create_sheet("Kapsam")
    scope_rows = [
        ("Sayfa anahtarı", key),
        ("İngilizce URL", f"https://kayagnhlondon.com{en_path}" if en_path else ""),
        ("Türkçe URL", f"https://kayagnhlondon.com{tr_path}" if tr_path else "Türkçe karşılığı yok"),
        ("İçerik satırı", len(rows)),
        ("Kapsam", "Sayfanın <main> alanındaki içerik, SEO başlığı/açıklaması ve erişilebilirlik metinleri. Ortak header, footer, rezervasyon formu ve cookie bildirimi dahil değildir."),
        ("Kullanım", "Düzeltme önerilerinizi Kontrol notu sütununa yazabilirsiniz."),
    ]
    for row in scope_rows:
        scope.append(row)
    scope.column_dimensions["A"].width = 22
    scope.column_dimensions["B"].width = 110
    for row in scope.iter_rows():
        for cell in row:
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    for cell in scope["A"]:
        cell.font = Font(bold=True)

    workbook.save(output)


def safe_name(value):
    return re.sub(r"[^a-z0-9-]+", "-", value.lower()).strip("-")


def make_index(records):
    output = OUTPUT_ROOT / "index.xlsx"
    workbook = Workbook()
    sheet = workbook.active
    sheet.title = "Sayfalar"
    sheet.append(["Dosya", "Sayfa anahtarı", "EN URL", "TR URL", "İçerik satırı", "Durum"])
    for record in records:
        sheet.append(record)
    apply_sheet_style(sheet)
    sheet.column_dimensions["A"].width = 45
    sheet.column_dimensions["B"].width = 30
    sheet.column_dimensions["C"].width = 60
    sheet.column_dimensions["D"].width = 60
    return workbook, output


def validate_workbook(path):
    workbook = load_workbook(path, read_only=True)
    sheet = workbook[workbook.sheetnames[0]]
    if sheet.max_row < 2 or sheet["A1"].value != "EN" or sheet["B1"].value != "TR":
        raise RuntimeError(f"Geçersiz Excel: {path}")


def main():
    PAGES_DIR.mkdir(parents=True, exist_ok=True)
    manifest = route_manifest()
    records = []
    failures = []

    for route in manifest["routes"]:
        key = route["key"]
        if key == "home":
            home_path = OUTPUT_ROOT / "homepage-en-tr.xlsx"
            workbook = load_workbook(home_path, read_only=True)
            row_count = workbook["Homepage"].max_row - 1
            records.append((
                home_path.name,
                key,
                f"https://kayagnhlondon.com{route['en']}",
                f"https://kayagnhlondon.com{route['tr']}",
                row_count,
                "Hazır",
            ))
            continue
        try:
            en_entries = extract_html(fetch(route["en"]))
            tr_entries = extract_html(fetch(route["tr"]))
            rows = pair_entries(en_entries, tr_entries)
            filename = f"{safe_name(key)}.xlsx"
            output = PAGES_DIR / filename
            write_page_workbook(output, key, route["en"], route["tr"], rows)
            validate_workbook(output)
            records.append((
                f"pages/{filename}",
                key,
                f"https://kayagnhlondon.com{route['en']}",
                f"https://kayagnhlondon.com{route['tr']}",
                len(rows),
                "Hazır",
            ))
            print(f"OK {key}: {len(rows)}")
        except Exception as error:
            failures.append((key, str(error)))
            print(f"ERROR {key}: {error}")

    en_only = [
        *manifest["enOnly"],
        *manifest["blogs"],
    ]
    for path in en_only:
        key = f"en-only-{safe_name(path)}"
        try:
            en_entries = extract_html(fetch(path))
            rows = pair_entries(en_entries, [])
            filename = f"{key}.xlsx"
            output = PAGES_DIR / filename
            write_page_workbook(output, key, path, "", rows)
            validate_workbook(output)
            records.append((
                f"pages/{filename}",
                key,
                f"https://kayagnhlondon.com{path}",
                "",
                len(rows),
                "Yalnızca EN",
            ))
            print(f"OK {key}: {len(rows)}")
        except Exception as error:
            failures.append((key, str(error)))
            print(f"ERROR {key}: {error}")

    index_workbook, index_path = make_index(records)
    index_workbook.save(index_path)

    zip_path = OUTPUT_ROOT / "all-page-translations.zip"
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as archive:
        archive.write(index_path, index_path.relative_to(OUTPUT_ROOT))
        archive.write(OUTPUT_ROOT / "homepage-en-tr.xlsx", "homepage-en-tr.xlsx")
        for path in sorted(PAGES_DIR.glob("*.xlsx")):
            archive.write(path, path.relative_to(OUTPUT_ROOT))

    if failures:
        details = "; ".join(f"{key}: {error}" for key, error in failures)
        raise RuntimeError(f"{len(failures)} sayfa başarısız: {details}")

    print(json.dumps({
        "files": len(records),
        "zip": str(zip_path),
        "index": str(index_path),
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()

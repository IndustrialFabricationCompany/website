#!/usr/bin/env python3
"""Validate local page/asset links, then stage the static site for GitHub Pages."""
from html.parser import HTMLParser
from pathlib import Path
import re
import shutil
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / '_site'
ASSET_DIRECTORIES = ('css', 'js', 'fonts', 'webfonts', 'images', 'licenses')


class References(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in ('href', 'src', 'data', 'poster', 'background') and value:
                self.urls.append(value)


def validate():
    errors = []
    pages = sorted(ROOT.glob('*.html'))
    if not (ROOT / 'index.html').is_file():
        errors.append('Missing index.html')
    checked = 0
    for source in pages + sorted((ROOT / 'css').rglob('*.css')):
        text = source.read_text(encoding='utf-8-sig')
        if source.suffix == '.html':
            parser = References()
            parser.feed(text)
            urls = parser.urls
            if not text.lstrip().lower().startswith('<!doctype html>'):
                errors.append(f'{source.name}: missing HTML doctype')
        else:
            urls = [match[1] for match in re.findall(
                r'url\(\s*([\"\']?)(.*?)\1\s*\)', text)]
        for url in urls:
            parts = urlsplit(url)
            if parts.scheme or parts.netloc or not parts.path:
                continue
            path = unquote(parts.path)
            if path.startswith('/'):
                errors.append(f'{source.name}: root-relative URL breaks project hosting: {url}')
                continue
            target = (source.parent / path).resolve()
            if not target.is_relative_to(ROOT) or not target.is_file():
                errors.append(f'{source.relative_to(ROOT)}: missing local target {url}')
            elif target.suffix.lower() == '.php':
                errors.append(f'{source.name}: PHP is unsupported on GitHub Pages: {url}')
            checked += 1
    if errors:
        raise SystemExit('\n'.join(errors))
    print(f'Validated {len(pages)} HTML pages and {checked} local references.')
    return pages


def main():
    pages = validate()
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir()
    for page in pages:
        shutil.copy2(page, OUTPUT / page.name)
    shutil.copy2(ROOT / '.nojekyll', OUTPUT / '.nojekyll')
    for directory in ASSET_DIRECTORIES:
        shutil.copytree(ROOT / directory, OUTPUT / directory)
    print(f'Staged {sum(p.is_file() for p in OUTPUT.rglob("*"))} files in {OUTPUT}')


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Build dist/rescue-the-princess.html: index.html with three.js inlined, one file that runs offline."""
import pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text(encoding='utf-8')
three = (root / 'vendor' / 'three.min.js').read_text(encoding='utf-8').replace('</script', '<\\/script')
tag = re.search(r'<script[^>]*src="vendor/three\.min\.js"[^>]*></script>', html)
if not tag:
    raise SystemExit('three.js script tag not found in index.html')
out = html[:tag.start()] + '<script>' + three + '</script>' + html[tag.end():]
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist' / 'rescue-the-princess.html').write_text(out, encoding='utf-8')
print('wrote dist/rescue-the-princess.html', len(out) // 1024, 'KB')

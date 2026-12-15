# Used by the GitHub Pages workflow. Copies an Astro dist folder and rewrite root-absolute URLs to relative ones,
# with explicit index.html, so the site works when served from a sub-path.
import os, re, shutil, sys, posixpath
src, dst = sys.argv[1], sys.argv[2]
shutil.rmtree(dst, ignore_errors=True); shutil.copytree(src, dst)
def rel(target, here_dir):
    path, sep, frag = target.partition('#')
    if path.endswith('/') or path == '': path = path + 'index.html'
    r = posixpath.relpath(path, here_dir or '/')
    return r + (sep + frag if sep else '')
attr = re.compile(r'''((?:href|src|poster|content|data-img)=["'])(/(?!/)[^"']*)''')
cssurl = re.compile(r'''url\((["']?)(/(?!/)[^)"']*)''')
for root, _, files in os.walk(dst):
    for f in files:
        p = os.path.join(root, f); here = '/' + os.path.relpath(root, dst).replace('.', '') if root != dst else '/'
        here = '/' + os.path.relpath(root, dst) if root != dst else '/'
        if f.endswith('.html'):
            s = open(p, encoding='utf-8').read()
            s = attr.sub(lambda m: m.group(1) + rel(m.group(2), here) if not m.group(0).startswith('content') else m.group(0), s)
            s = cssurl.sub(lambda m: 'url(' + m.group(1) + rel(m.group(2), here), s)
            open(p, 'w', encoding='utf-8').write(s)
        elif f.endswith('.css'):
            s = open(p, encoding='utf-8').read()
            s = cssurl.sub(lambda m: 'url(' + m.group(1) + rel(m.group(2), here), s)
            open(p, 'w', encoding='utf-8').write(s)

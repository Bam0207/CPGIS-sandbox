"""Add a content hash to our own CSS/JS links so browsers fetch fresh copies after each publish."""
import hashlib, os, re

_hashes = {}

def on_config(config, **kwargs):
    _hashes.clear()
    for rel in ('assets/extra.css', 'assets/lesson.js', 'assets/ring.js'):
        path = os.path.join(config['docs_dir'], rel)
        if os.path.exists(path):
            with open(path, 'rb') as f:
                _hashes[rel] = hashlib.md5(f.read()).hexdigest()[:8]
    return config

def on_post_page(output, **kwargs):
    for rel, h in _hashes.items():
        output = re.sub(r'((?:href|src)="[^"]*' + re.escape(rel) + r')"', r'\1?v=' + h + '"', output)
    return output

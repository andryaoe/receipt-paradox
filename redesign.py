from pathlib import Path
import re

p = Path("index.html")
html = p.read_text()

# Body anchor
html = html.replace("<body>", '<body id="top">', 1)

# Desktop sidebar
header = '''<header class="topbar">
  <a class="brand" href="#top">
    <span class="brand-mark">R</span>
    <span>RECEIPT<br><small>RESEARCH DASHBOARD</small></span>
  </a>
  <div class="sidebar-caption">INVESTIGATION MENU</div>
  <nav id="navigation">
    <a href="#top"><span>⌂</span> Overview</a>
    <a href="#findings"><span>◈</span> Key Findings</a>
    <a href="#chemistry"><span>⚗</span> Chemistry</a>
    <a href="#evidence"><span>▤</span> Evidence</a>
    <a href="#exposure-calculator"><span>⌗</span> Calculator</a>
    <a href="#exposure"><span>⇢</span> Exposure</a>
    <a href="#sources"><span>↗</span> Sources</a>
  </nav>
  <div class="sidebar-bottom">
    <span class="sidebar-bottom-icon">✦</span>
    <strong>Independent research</strong>
    <small>POIDH BOUNTY #1604</small>
    <a href="https://poidh.xyz/base/bounty/1604" target="_blank" rel="noopener">View original bounty ↗</a>
  </div>
</header>'''

html, count = re.subn(
    r'<header class="topbar">.*?</header>',
    header, html, count=1, flags=re.S
)
if count != 1:
    raise SystemExit("Header lama tidak ditemukan. Tidak ada perubahan.")

# Mobile bottom navigation
mobile_nav = '''
<nav class="mobile-tabs" aria-label="Mobile navigation">
  <a href="#top" class="active"><span>⌂</span><small>Home</small></a>
  <a href="#evidence"><span>▤</span><small>Evidence</small></a>
  <a href="#exposure-calculator"><span>⌗</span><small>Exposure</small></a>
  <a href="#sources"><span>↗</span><small>Sources</small></a>
</nav>
'''
html = html.replace('<script src="app.js"></script>', mobile_nav + '\n<script src="app.js"></script>')

# Remove malformed duplicated source links after the valid source list
marker = html.find('<b>↗</b>', html.find('<div class="source-list">'))
if marker != -1:
    end = html.find('  </div>\n</section>', marker)
    if end != -1:
        html = html[:marker] + '</section>' + html[end + len('  </div>\n</section>'):]

p.write_text(html)
print("HTML dashboard berhasil diperbarui.")

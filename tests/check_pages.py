"""Run with python tests/check_pages.py; no third-party dependencies."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import posixpath
import re

class Doc(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.ids, self.links = [], []
        self.h1 = self.forms = self.cards = self.current = 0
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            self.ids.append(a['id'])
        if tag == 'a':
            self.links.append(a.get('href', ''))
            self.current += a.get('aria-current') == 'page'
        self.h1 += tag == 'h1'
        self.forms += tag == 'form'
        self.cards += 'package-card' in a.get('class', '').split()

root = Path(__file__).resolve().parents[1] / 'dist'
docs = {p.name: Doc(p.read_text()) for p in root.glob('*.html')}
main_pages = ['index.html', 'services.html', 'pricing.html', 'work.html', 'about.html', 'contact.html']
for filename, doc in docs.items():
    assert doc.h1 == 1, (filename, 'expected one main heading')
    assert len(doc.ids) == len(set(doc.ids)), (filename, 'duplicate IDs')
    for href in doc.links:
        url = urlsplit(href)
        if url.scheme or url.netloc:
            continue
        target = posixpath.normpath(url.path).lstrip('/') if url.path else (filename if href.startswith('#') else 'index.html')
        if target in ('', '.'):
            target = 'index.html'
        if target == 'privacy':
            target = 'privacy.html'
        assert (root / target).is_file(), (filename, href, 'missing page')
        if url.fragment:
            assert url.fragment in (docs[target].ids if target in docs else Doc((root / target).read_text()).ids), (filename, href, 'missing section')
    if filename in main_pages:
        assert doc.current == 1, (filename, 'expected one active nav item')
        source = (root / filename).read_text()
        assert 'noindex' not in source, (filename, 'public page should be indexable')
        assert 'preview-notice' not in source, (filename, 'preview notice should be absent')
        assert '$750' not in source and '$59/month' not in source, (filename, 'obsolete offer')
    assert doc.forms == (1 if filename == 'contact.html' else 0), (filename, 'form migration')
    print(filename, 'passed headings, links, anchors, and navigation')
assert docs['pricing.html'].cards == 9
pricing = (root / 'pricing.html').read_text()
for price in ('$595', '$995', '$1,495', '$1,345', '$1,995', '$199/mo', '$159/mo', '$449/mo', '$359/mo', '$797/mo', '$637/mo'):
    assert price in pricing, ('pricing price missing', price)
assert "All communication is by email. You'll receive a written scope and quote before any work begins. Half due to start, half before launch (or monthly for care plans)." in pricing
assert "Founding client offer: 20% off one-time website builds for the first 5 clients. In exchange we ask for a short testimonial and permission to show the finished site in our portfolio." in pricing
assert "Founding clients — the first clients, for the first year — receive 20% off the list price." in pricing
assert 'under review' not in pricing.lower() and 'draft menu' not in pricing.lower()
assert (root / 'index.html').read_text().count('<section') == 2
contact = (root / 'contact.html').read_text()
assert 'name="website-inquiry"' in contact and 'method="POST"' in contact and 'data-netlify="true"' in contact
assert 'netlify-honeypot="bot-field"' in contact and 'name="bot-field"' in contact
assert 'name="form-name" value="website-inquiry"' in contact
for field in ('name="name"', 'name="business"', 'type="email"', 'name="email"', 'name="website"', 'name="referral"', 'name="details"', 'name="needs[]"', 'name="customer_actions[]"'):
    assert field in contact, field
assert contact.count('name="needs[]"') == 6 and contact.count('name="customer_actions[]"') == 8
assert 'Email only. We reply within one business day.' in contact
assert 'nothing is purchased until you approve a written quote' in contact
website = re.search(r'<input[^>]*name="website"[^>]*>', contact)
assert website and 'required' not in website.group(0) and 'type="url"' in website.group(0)
assert 'currentSite' not in contact and 'name="category"' not in contact and 'name="goal"' not in contact
for choice in ('Google search', 'Referral / word of mouth', 'Saw a site we built', 'Email from us', 'New informational site', 'New site with booking', 'New site with store', 'Improve existing site', 'Monthly care only', 'Find hours &amp; location', 'Call or email you', 'Request a quote', 'Book an appointment', 'Buy products online', 'See your work / gallery', 'Read reviews'):
    assert choice in contact, choice
assert 'facebook' not in contact.lower() and 'social' not in contact.lower()
assert 'does not place an order' not in contact
privacy = (root / 'privacy.html').read_text()
assert 'noindex' not in privacy and 'preview-notice' not in privacy, 'privacy page should be public'
for filename in main_pages + ['privacy.html']:
    page = (root / filename).read_text()
    assert 'coalriverstandard@gmail.com' in page, (filename, 'email missing')
    assert 'Email only' in page, (filename, 'email-only contact missing')
    assert 'Charleston, WV' in page, (filename, 'location missing')
not_found = (root / '404.html').read_text()
assert 'name="robots" content="noindex"' in not_found, '404 should stay noindex'
for demo in sorted((root / 'demos').glob('*.html')):
    demo_source = demo.read_text()
    assert 'noindex,nofollow' in demo_source, (demo.name, 'demo should stay noindex')
    assert 'FICTIONAL PORTFOLIO DEMONSTRATION' in demo_source, (demo.name, 'fictional demo notice missing')
banned = re.compile(r'sean|wilmot|albans', re.I)
for path in root.rglob('*'):
    if path.is_file():
        text = path.read_text(encoding='utf-8', errors='replace')
        match = banned.search(text)
        assert not match, (path.relative_to(root), match.group(0) if match else '')
print('Passed: short homepage, build and care prices, public pages, and single contact form.')

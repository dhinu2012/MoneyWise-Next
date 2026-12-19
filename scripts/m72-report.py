"""Assemble evidence captured from the M7.1 and M7.2 production previews."""
import csv
from collections import Counter
from html import escape
import json
from pathlib import Path
import re
import sys


ROOT = Path(__file__).resolve().parents[1]
AUDIT = ROOT / 'docs/qa/m72'
BASELINE = ROOT / 'docs/qa/m71-polish'
METRIC_KEY = ('screen', 'width', 'height', 'theme')


def write_csv(path, fields, rows):
    with path.open('w', newline='') as handle:
        output = csv.writer(handle, lineterminator='\n')
        output.writerow(fields)
        output.writerows(rows)


def comparison():
    def key(row):
        return tuple(row[k] for k in METRIC_KEY)

    before = {key(m): m for m in json.loads((BASELINE / 'metrics.json').read_text())}
    after = json.loads((AUDIT / 'metrics.json').read_text())
    columns = [k for k in after[0] if k not in METRIC_KEY]
    assert before.keys() == {key(m) for m in after}
    write_csv(AUDIT / 'comparison.csv', [*METRIC_KEY, *(f'{k}_{v}' for k in columns for v in ('m71', 'm72'))],
              [(*key(m), *(x for k in columns for x in (before[key(m)][k], m[k]))) for m in after])


def regression(vitest, browser):
    unit = json.loads(vitest.read_text())
    rows = [
        ('Vitest', Path(f['name']).relative_to(ROOT).as_posix(), x['fullName'], x['status'])
        for f in unit['testResults'] for x in f['assertionResults']
    ]
    log = re.sub(r'\x1b\[[0-9;]*m', '', browser.read_text())
    checks = re.findall(r'^\s+✓\s+(\d+) \[(chromium|webkit)\] › (\S+):\d+:\d+ › (.+?) \([\d.]+[ms]+\)$', log, re.M)
    rows.extend((engine, path, case, 'passed') for _, engine, path, case in sorted(checks, key=lambda c: int(c[0])))
    totals = Counter(row[0] for row in rows)
    assert unit['numTotalTests'] == unit['numPassedTests'] == totals['Vitest'], totals
    assert f"{len(checks)} passed" in log and totals['chromium'] == totals['webkit'], totals
    with (BASELINE / 'regression.csv').open() as handle:
        previous = Counter(tuple(row.values()) for row in csv.DictReader(handle))
    missing = previous - Counter(rows)
    assert not missing, missing
    write_csv(AUDIT / 'regression.csv', ['runner', 'test_file', 'case', 'result'], rows)
    print(dict(totals), 'including all', previous.total(), 'M7.1 cases')


def gallery():
    sections = [
        ('Home and navigation', ('home', 'activity', 'plan', 'insights')),
        ('Quick Add and records', ('quick-add', 'picker', 'notes', 'saved', 'settings', 'money', 'empty')),
        ('A savings goal from start to finish', ('goals', 'add-to-savings', 'target-reached', 'completion', 'collection')),
        ('Spending outcomes and plans', ('buy', 'release', 'spending', 'feasibility', 'what-if', 'limits', 'wishlist', 'breakdown', 'observations')),
        ('Grow and progress', ('grow', 'growth-loss', 'sandbox', 'progress', 'level-up')),
        ('Wallets, borrowing and future money', ('wallets', 'debts', 'regular', 'forecast', 'review-repayment')),
    ]
    files = list((AUDIT / 'after').glob('*.png'))
    index = []
    figures = []
    for section, stems in sections:
        figures.append(f'<h2>{section}</h2>')
        for path in sorted(files):
            if not any(path.stem.lower().replace(' ', '-').startswith(stem) for stem in stems):
                continue
            state, width, theme, _ = path.stem.rsplit('-', 3)
            title = f'{state.replace("-", " ").capitalize()} · {width}px · {theme}'
            after = 'after/' + path.name
            previous = BASELINE / 'after' / path.name
            match = '../m71-polish/after/' + path.name if previous.is_file() else ''
            group = [('M7.1 final polish', match)] if match else []
            group.append(('M7.2', after))
            cards = ''.join(f'<figure><figcaption>{label}</figcaption><a href="{escape(file, quote=True)}">'
                            f'<img loading="lazy" src="{escape(file, quote=True)}" alt="{escape(title, quote=True)}"></a></figure>'
                            for label, file in group)
            figures.append(f'<article><h3>{escape(title)}</h3><div>{cards}</div></article>')
            index.append((section, state, width, theme, match, after))
    assert len(index) == len(files) == len({i[-1] for i in index}), (len(files), len(index))
    write_csv(AUDIT / 'screenshot-index.csv', ('section', 'state', 'width', 'theme', 'm71', 'm72'), index)
    clips = ''.join(f'<figure><figcaption>{label}</figcaption><video controls preload="metadata" src="{src}-motion.webm"></video></figure>'
                    for label, src in [('Standard motion','normal'), ('Reduced motion','reduced')])
    template = """<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MoneyWise M7.2 evidence</title>
<style>
body { color: #1f2921; background: #f5f5f0; font: 1rem/1.55 system-ui, sans-serif; max-width: 86rem; margin: auto; padding: 1rem; }
article { border-top: 1px solid #b7c0ad; padding-top: .5rem; }
article>div, .clips { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,320px),1fr)); gap: 1rem; }
figure { margin: 0 0 1rem; } img, video { max-width: 100%; height: auto; display: block; } a { color: #30553b; }
</style>
<h1>MoneyWise M7.2 production evidence</h1>
<p>Local production previews with fictional student records. Paired images use the same profile and viewport when the final-polish archive has a matching capture. Open any image for the original PNG.</p>
<p><a href="comparison.csv">Screen measurements</a> · <a href="contrast.csv">Contrast</a> · <a href="regression.csv">Test cases</a> · <a href="screenshot-index.csv">Capture index</a></p>
<h2>Motion recordings</h2><div class="clips">CLIPS</div>
FIGURES
"""
    (AUDIT / 'index.html').write_text(template.replace('CLIPS', clips).replace('FIGURES', '\n'.join(figures)))
    print(len(files), 'after images and', sum(bool(r[-2]) for r in index), 'before pairs')


if __name__ == '__main__':
    comparison()
    regression(Path(sys.argv[1]), Path(sys.argv[2]))
    gallery()

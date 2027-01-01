#!/usr/bin/env python3
"""로피탈 한 장 정리표 외국어판 6개(cheatsheet.??.html) 조립.
한국어 cheatsheet.html에 content/cheatsheet_text.py 번역표를 입히고, 언어 메뉴·hreflang·글꼴은 같은 언어의 12장에서 가져온다.
한국어판에 언어 메뉴가 없으면 함께 넣는다.  사용: tools/build.py 다음에 python3 tools/build_cheatsheet_i18n.py"""
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'content'))
import html
from cheatsheet_text import KEYS, T
BASE, SLUG = '12_final_review', 'cheatsheet'
INL = re.compile(r'</?(?:b|i|em|strong|sub|sup|br|small)\b[^>]*>')
PRINT = ('<style id="cs-print">@media print{.cs-head p{font-size:12px;line-height:1.35}.cs-card h2{font-size:13.6px;line-height:1.25}.cs-card p,.cs-card li,.cs-take{font-size:12px;line-height:1.34;margin:2px 0}'
         '.cs-f{font-size:13px;padding:3px 6px;margin:3px 0}.cs-card .cs-mini,.cs-card .cs-link,.cs-card .tw table,.cs-card .tb{font-size:11.4px;line-height:1.3}'
         '.cs-card .tb td,.cs-card .tb th{padding:1px 6px;line-height:1.28}.cs-card svg{max-width:255px!important}.cs-card{padding:5px 9px;margin-bottom:6px}.note{font-size:10px}}</style>')
CUT = re.compile(r'(<(?:script|style)\b.*?</(?:script|style)>|<!--.*?-->|<[^>]+>)', re.S)
SW = re.compile(r'<!-- i18n:switcher -->.*?<!-- /i18n:switcher -->', re.S)
rd = lambda f: open(os.path.join(ROOT, f), encoding='utf-8').read()


def wr(f, s):
    open(os.path.join(ROOT, f), 'w', encoding='utf-8').write(s)


def dress(page, L):
    """12장의 언어 메뉴·hreflang·글꼴 묶음을 옮겨 단다."""
    ref = rd(BASE + ('' if L == 'ko' else '.' + L) + '.html')
    head = ref[:ref.index('<body')]
    page = SW.sub('', page)
    page = re.sub(r'<link rel="alternate" hreflang=[^>]*>', '', page)
    extra = ''.join(re.findall(r'<link rel="alternate" hreflang=[^>]*>', head))
    if L != 'ko':
        extra += ''.join(re.findall(r'<link rel="stylesheet" href="https://fonts[^>]*>(?=<style data-i18n-font)|<style data-i18n-font>.*?</style>|<style id="i18n-wrap">.*?</style>', head, re.S))
    page = page.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + SW.search(head)[0].replace(BASE, SLUG), 1)
    return page.replace('</head>', extra.replace(BASE, SLUG) + '</head>', 1)


def translate(page, L):
    ref = rd(BASE + '.' + L + '.html')
    tab = dict(zip(KEYS, T[L]))
    if tab[KEYS[-1]] is None:      # 시리즈 안내 문장은 12장 바닥글 그대로
        tab[KEYS[-1]] = re.search(r'<p class="note">([^<]*fruitfly-lab-expressions[^<]*)</p>', ref)[1]
    out, buf = [], ''
    for x in CUT.split(page) + [None]:
        if x is not None and (not x.startswith('<') or INL.fullmatch(x)):
            buf += x
            continue
        s = buf.strip()
        out.append(buf.replace(s, tab.get(s, s), 1) if s else buf)
        buf = ''
        if x is None:
            break
        if not x.startswith(('<script', '<style', '<!--')):
            x = re.sub(r'(\s(?:alt|title|aria-label|content)=")([^"]*)(")', lambda m: m[1] + html.escape(tab.get(html.unescape(m[2]), html.unescape(m[2])), quote=True) + m[3], x)
        out.append(x)
    page = ''.join(out).replace('<html lang="ko">', re.search(r'<html[^>]*>', ref)[0], 1)
    # 번역문은 길어서 그림 속 글자를 선과 겹치지 않는 자리로 옮긴다
    for a, b in (('<text x="312" y="38"', '<text x="504" y="194" text-anchor="end"'), ('<text x="352" y="74"', '<text x="434" y="68" text-anchor="end"'),
                 ('<text x="436" y="124"', '<text x="504" y="128" text-anchor="end"'),
                 ('x1="340" y1="185" x2="470"', 'x1="353" y1="170" x2="470"'), ('.cs-steps{', '.cs-card .tb{display:table}.cs-card .tb td:nth-child(2),.cs-card .tb th:nth-child(2){width:45%}.cs-steps{')):
        assert a in page, a
        page = page.replace(a, b, 1)
    if L != 'zh':     # 글이 긴 언어는 인쇄 글자를 조금 줄여 A4 한 장에 맞춘다
        page = page.replace('</head>', PRINT + '</head>', 1)
    # 안쪽 링크와 스크립트를 같은 언어 파일로
    def to(m):
        f = m[2][:-len(m[3])] + '.' + L + m[3]
        return m[1] + f + '"' if os.path.exists(os.path.join(ROOT, f)) else m[0]
    return re.sub(r'((?:href|src)=")((?!https?:)[\w/.-]+?(\.html|\.js))"', to, page)


if __name__ == '__main__':
    ko = rd(SLUG + '.html')
    wr(SLUG + '.html', dress(ko, 'ko'))
    for L in T:
        p = dress(translate(ko, L), L)
        left = re.findall('[가-힣]+', re.sub(r'<(script|style)\b.*?</\1>', '', p, flags=re.S))
        wr('%s.%s.html' % (SLUG, L), p)
        print(SLUG, L, '남은 한국어', left)

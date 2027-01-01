#!/usr/bin/env python3
"""외국어판에 한국어로 남은 글을 content/i18n_fill.json 번역표로 채운다.
화면 글(문장 단위)·속성(alt, 용어 말풍선 등)·실습 자료(data-o)·퀴즈 자료(page-data)를 옮긴다.
외국어판을 다시 조립해 한국어가 되살아나면 이 도구를 한 번 더 돌리면 된다.  사용: python3 tools/i18n_fill.py"""
import glob, html, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAB = json.load(open(os.path.join(ROOT, 'content', 'i18n_fill.json'), encoding='utf-8'))
RAW = TAB.pop('#raw', [])   # [파일, 바꿀 글, 번역] — 스크립트 속 글처럼 문장으로 자를 수 없는 곳
HG = re.compile('[가-힣]')
INL = re.compile(r'</?(?:b|i|em|strong|sub|sup|br|small)\b[^>]*>')
CUT = re.compile(r'(<(?:script|style)\b.*?</(?:script|style)>|<!--.*?-->|<[^>]+>)', re.S)
ATTR = re.compile(r'(\s(?:alt|title|aria-label|data-t|data-d|content|data-o)=")([^"]*)(")')


def fill(page, L):
    left = []

    def tr(s):
        if not HG.search(s):
            return s
        t = TAB.get(s, {}).get(L)
        if t is None:
            left.append(s)
            return s
        return t

    def walk(o):
        return tr(o) if isinstance(o, str) else [walk(v) for v in o] if isinstance(o, list) else {k: walk(v) for k, v in o.items()} if isinstance(o, dict) else o

    def attr(m):
        v = html.unescape(m[2])
        if not HG.search(v):
            return m[0]
        v = json.dumps(walk(json.loads(v)), ensure_ascii=False) if 'data-o=' in m[1] else tr(v)
        return m[1] + html.escape(v, quote=True) + m[3]

    out, buf = [], ''
    for x in CUT.split(page) + [None]:
        if x is not None and (not x.startswith('<') or INL.fullmatch(x)):
            buf += x
            continue
        if buf:
            s = buf.strip()
            out.append(buf.replace(s, tr(s), 1) if s else buf)
            buf = ''
        if x is None:
            break
        if 'id="page-data"' in x[:80]:
            a, b = x.index('>') + 1, x.rindex('</script>')
            x = x[:a] + json.dumps(walk(json.loads(x[a:b])), ensure_ascii=False).replace('</', '<\\/') + x[b:]
        elif not x.startswith(('<script', '<style', '<!--')):
            x = ATTR.sub(attr, x)
        out.append(x)
    return ''.join(out), left


if __name__ == '__main__':
    n = 0
    for f, a, b in RAW:
        q = os.path.join(ROOT, f)
        s = open(q, encoding='utf-8').read()
        if a in s:
            open(q, 'w', encoding='utf-8').write(s.replace(a, b))
            n += 1
    for L in ('en', 'zh', 'ja', 'uz', 'ru', 'vi'):
        for f in sorted(glob.glob(os.path.join(ROOT, '*.%s.html' % L)) + glob.glob(os.path.join(ROOT, 'practice', '*.%s.html' % L))):
            s = open(f, encoding='utf-8').read()
            t, left = fill(s, L)
            if t != s:
                open(f, 'w', encoding='utf-8').write(t)
                n += 1
            if left:
                print(os.path.relpath(f, ROOT), '남은 한국어', left)
    print('고친 페이지', n)

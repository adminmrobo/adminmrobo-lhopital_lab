#!/usr/bin/env python3
"""보충 장 「평균값 정리」(mean_value_theorem*.html) 7개 언어판 조립.
머리(글꼴·언어 메뉴·보정 코드)와 바닥글은 같은 언어의 03장 페이지에서 가져오고, 문구는 content/mvt_text.py에서 읽는다.
사용: python3 tools/build_mvt.py   (tools/build.py와 따로 돈다)"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path[:0] = [os.path.join(ROOT, 'tools'), os.path.join(ROOT, 'content')]
import build as B
from mvt_text import T, LANGS

SLUG, BASE = 'mean_value_theorem', '03_slope_derivative'
NAMES = {'doc': ['박사', 'Doctor', '博士', '博士', 'Doktor', 'Доктор', 'Tiến sĩ'],
         'fly': ['초파리 연구원', 'Fruit Fly Researcher', '果蝇研究员', 'ショウジョウバエ研究員', 'Meva pashshasi tadqiqotchisi', 'Исследователь-дрозофила', 'Nhà nghiên cứu Ruồi giấm'],
         'robo': ['주판봇', 'AbaBot', '算盘宝', 'アバボット', 'AbaBot', 'АбаБот', 'AbaBot'],
         'asst': ['조수 하루', 'Assistant Haru', '助手 Haru', '助手ハル', 'Yordamchi Haru', 'Ассистент Хару', 'Trợ lý Haru']}

JS = r'''(function(){var S=JSON.parse(document.getElementById('mvt-str').textContent),N='http://www.w3.org/2000/svg';
var C={sq:{f:function(x){return x*x},d:function(x){return 2*x},c:2,a:1,b:3,lo:.4,hi:3.4},cu:{f:function(x){return x*x*x},d:function(x){return 3*x*x},c:2/Math.sqrt(3),a:0,b:2,lo:-.4,hi:2.2},
sin:{f:Math.sin,d:Math.cos,c:Math.PI/2,a:0,b:Math.PI,lo:-.4,hi:3.6},abs:{f:Math.abs,d:function(x){return Math.abs(x)<1e-9?NaN:(x<0?-1:1)},a:-1,b:2,lo:-1.4,hi:2.4}};
var root=document.getElementById('mvt'),svg=root.querySelector('svg'),r=root.querySelector('input'),k='sq',W=640,H=340,P=34;
function E(t,a,s){var e=document.createElementNS(N,t);for(var i in a)e.setAttribute(i,a[i]);if(s!=null)e.textContent=s;svg.appendChild(e);return e}
function n(v){return (Math.abs(v)<.005?0:v).toFixed(2).replace('-','−')}
function draw(){var c=C[k],x=c.a+(c.b-c.a)*r.value/200,i,ys=[];if(c.c&&Math.abs(x-c.c)<=(c.b-c.a)/200)x=c.c;
 for(i=0;i<=80;i++)ys.push(c.f(c.lo+(c.hi-c.lo)*i/80));
 var y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys),p=(y1-y0)*.12;y0-=p;y1+=p;
 var X=function(v){return P+(v-c.lo)/(c.hi-c.lo)*(W-2*P)},Y=function(v){return H-P-(v-y0)/(y1-y0)*(H-2*P)};
 svg.textContent='';if(y0<0&&y1>0)E('line',{x1:P,x2:W-P,y1:Y(0),y2:Y(0),stroke:'#c3ccd4'});
 var d='';for(i=0;i<=160;i++){var u=c.lo+(c.hi-c.lo)*i/160;d+=(i?'L':'M')+X(u).toFixed(1)+' '+Y(c.f(u)).toFixed(1)}
 E('path',{d:d,fill:'none',stroke:'#2f6f8f','stroke-width':4});
 E('line',{x1:X(c.a),y1:Y(c.f(c.a)),x2:X(c.b),y2:Y(c.f(c.b)),stroke:'#a35c00','stroke-width':3,'stroke-dasharray':'9 7'});
 var m=(c.f(c.b)-c.f(c.a))/(c.b-c.a),s=c.d(x),ok=Math.abs(s-m)<1e-6,w=(c.hi-c.lo)*.2;
 if(!isNaN(s))E('line',{x1:X(x-w),y1:Y(c.f(x)-s*w),x2:X(x+w),y2:Y(c.f(x)+s*w),stroke:'#c9302c','stroke-width':4});
 [[c.a,'a'],[c.b,'b']].forEach(function(q){E('circle',{cx:X(q[0]),cy:Y(c.f(q[0])),r:6,fill:'#16212b'});E('text',{x:X(q[0]),y:Y(c.f(q[0]))+24,'text-anchor':'middle','font-size':16,fill:'#16212b'},q[1])});
 E('circle',{cx:X(x),cy:Y(c.f(x)),r:8,fill:ok?'#13733a':'#c9302c',stroke:'#fff','stroke-width':2});
 root.querySelector('.mx').textContent='x = '+n(x);root.querySelector('.ma').textContent=n(m);root.querySelector('.mi').textContent=isNaN(s)?'—':n(s);
 var o=root.querySelector('.mm');o.textContent=isNaN(s)?S.corner:k==='abs'?S.no:ok?S.ok+' (c ≈ '+n(x)+')':s<m?S.lo:S.hi;o.style.background=ok?'var(--gfp-soft)':'var(--panel2)'}
root.querySelectorAll('button').forEach(function(b){b.onclick=function(){k=b.dataset.k;r.value=20;root.querySelectorAll('button').forEach(function(q){q.setAttribute('aria-pressed',q===b)});draw()}});
r.oninput=draw;draw()})();'''


def build(i, L):
    t = lambda k: T[k][i]
    e = B.esc
    suf = '' if L == 'ko' else '.' + L
    pg = lambda s: s + suf + '.html'
    ref = open(os.path.join(ROOT, pg(BASE)), encoding='utf-8').read()
    head = ref[:ref.index('<body')].replace(BASE, SLUG)
    head = re.sub(r'<!-- lab-kg:head -->.*?<!-- /lab-kg:head -->\n?', '', head, flags=re.S)
    old = re.search(r'<title>(.*?)</title>', head).group(1)
    head = head.replace(old, e(t('title')))
    head = re.sub(r'(<meta (?:name="description"|property="og:description") content=")[^"]*', lambda m: m.group(1) + e(t('q')), head)
    head = re.sub(r'img/og/og_\w+\.webp', 'img/og/og_mvt.webp', head)
    # 제목 상자가 주황 줄과 주판봇을 가리지 않게 오른쪽 위 빈자리로 (넓은 화면만)
    head = head.replace('</head>', '<style id="mvt-cover">@media (min-width:761px){.cover.has-img .ctext{top:3%;right:2%;width:33%;padding:8px 12px}.cover.has-img .ctext h1{font-size:clamp(15px,2vw,22px);line-height:1.3;margin:.3em 0 0}.cover.has-img .ctext p{display:none}.cover .ctext .no{font-size:12px}}</style>\n</head>')
    pic = lambda n: '<img class="scene" style="max-width:760px;margin:12px auto" loading="lazy" src="img/scene/scene_mvt_s%d.webp" width="1200" height="800" alt="%s">' % (n, e(t('alt%d' % n)))
    say = lambda w, m, k: '<div class="say" data-who="%s"><img class="who" data-who="%s" data-mood="%s" alt="" aria-hidden="true"><div><b class="name">%s</b><p>%s</p></div></div>' % (w, w, m, NAMES[w][i], t(k))
    tb = lambda hd, rows: '<div class="tw"><table class="tb"><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % (
        ''.join('<th>%s</th>' % x for x in hd), ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % x for x in r) for r in rows))
    sec = lambda n, body: '<section class="level" id="s%d"><div class="wrap"><h2>%s</h2>%s</div></section>' % (n, t('h%d' % n), body)
    li = lambda k: '<ul>%s</ul>' % ''.join('<li>%s</li>' % x for x in t(k))
    p = lambda k: '<p>%s</p>' % t(k)
    logo = re.search(r'<a class="logo".*?</a>', ref).group(0)
    o = [head + '<body>', '<nav class="top" aria-label="%s">%s%s</nav><div id="prog"></div>' % (e(t('title')), logo, ''.join('<a href="#s%d">%s</a>' % (n, t('n%d' % n)) for n in range(1, 7)))]
    o.append(B.cover_html('cover_mvt', t('title'), t('label'), t('sub'), t('alt0')) + '<header class="hero"><div class="wrap"><div class="kicker">%s</div><h1>%s</h1><p class="q">%s</p><p>%s</p></div></header>' % (t('label'), t('title'), t('q'), t('intro')))
    o.append(sec(1, p('s1a') + pic(1) + li('s1l') + '<div class="talk">' + say('robo', 'coin', 'd_robo1') + say('fly', 'magnify', 'd_fly1') + '</div>'))
    btn = ''.join('<button class="bt" type="button" data-k="%s" aria-pressed="%s">%s</button>' % (k, 'true' if k == 'sq' else 'false', v) for k, v in
                  [('sq', 'x² [1, 3]'), ('cu', 'x³ [0, 2]'), ('sin', 'sin x [0, π]'), ('abs', t('c4') + ' [−1, 2]')])
    o.append(sec(2, p('s2a') + tb([t('r1'), t('r2'), t('r3')], [['1', '2', t('lt')], ['1.5', '3', t('lt')], ['<b>2</b>', '<b>4</b>', '<b>%s</b>' % t('eq')], ['2.5', '5', t('gt')], ['3', '6', t('gt')]]) + p('s2b') + pic(2)
             + '<div class="panel" id="mvt"><div class="ptitle">%s</div><div class="ctrl" role="group">%s</div><svg viewBox="0 0 640 340" role="img" aria-label="%s" style="width:100%%;height:auto"></svg>'
               '<div class="ctrl"><input type="range" min="0" max="200" value="20" aria-label="x" style="flex:1 1 200px"><b class="mx"></b></div>'
               '<p style="margin:.3em 0">%s: <b class="ma"></b> · %s: <b class="mi"></b></p><p class="mm" aria-live="polite" style="margin:0;padding:8px 12px;border-radius:8px"></p></div>' % (t('pt'), btn, e(t('w_alt')), t('w_avg'), t('w_ins'))))
    o.append(sec(3, p('s3a') + '<p style="text-align:center;font-size:20px"><b>f′(c) = (f(b) − f(a)) / (b − a)</b></p>'
             + tb([t('colA'), t('colB')], [['(f(b) − f(a)) / (b − a)', t('p1')], ['f′(c)', t('p2')], ['a &lt; c &lt; b', t('p3')]]) + '<div class="recap">%s</div>' % t('s3b') + pic(3)))
    o.append(sec(4, li('s4l') + pic(4) + '<div class="lim">%s</div>' % t('s4b')))
    o.append(sec(5, p('s5a') + tb(['x', t('r5a'), t('r5b')], [['2.1', '4.1', '2.05'], ['2.01', '4.01', '2.005'], ['2.001', '4.001', '2.0005']]) + p('s5b') + pic(5)
             + '<p style="text-align:center;font-size:20px"><b>f(x) / g(x) = f′(c) / g′(c)</b> &nbsp; (f(a) = g(a) = 0)</p><div class="lim"><b>%s</b> — %s</div>' % (t('limb'), t('s5c'))
             + '<div class="talk">' + say('asst', 'spark', 'd_asst') + say('doc', 'judge', 'd_doc') + '</div>'))
    o.append(sec(6, '<div class="quiz" data-quiz="q"></div><p class="note">%s</p>' % t('src')))
    # 지식 색인
    for a in ('kg', 'export'):
        o.append(re.search(r'<section class="level" id="%s">.*?</section>' % a, ref, re.S).group(0))
    def node(id_, ty, ko, en, d, anchor):
        dd = {'ko': re.sub('<.*?>', '', T[d][0])}
        if i: dd[L] = re.sub('<.*?>', '', T[d][i])
        return {'id': id_, 'type': ty, 'label': {'ko': ko, 'en': en}, 'definition': dd, 'page': SLUG, 'anchor': anchor, 'level': 2, 'status': 'known', 'confidence': 'high',
                'domain': ['math'], 'family': 'calculus', 'source': [{'cite': 'stewart2015'}], 'match': []}
    top, m, r, c = 'lab:topic/mean-value-theorem', 'lab:concept/mean-value-theorem', 'lab:concept/rolle-theorem', 'lab:concept/cauchy-mean-value-theorem'
    kg = {'version': '1.0', 'page': SLUG, 'nodes': [node(top, 'Topic', T['title'][0], T['title'][1], 'q', '#top'), node(m, 'Concept', '평균값 정리', 'mean value theorem', 's3a', '#s3'),
          node(r, 'Concept', '롤의 정리', "Rolle's theorem", 's3b', '#s3'), node(c, 'Concept', '코시 평균값 정리', "Cauchy's mean value theorem", 's5b', '#s5'),
          {'id': 'lab:work/stewart2015', 'type': 'Work', 'label': {'ko': B.REFS['stewart2015']['title'], 'en': B.REFS['stewart2015']['title']}, 'page': SLUG, 'anchor': '#export', 'status': 'known', 'confidence': 'high', 'domain': ['math'], 'match': []}],
          'edges': [{'s': x, 'p': 'lab:partOf', 'o': top} for x in (m, r, c)] + [{'s': m, 'p': 'lab:prerequisiteOf', 'o': c}, {'s': r, 'p': 'lab:prerequisiteOf', 'o': m}] + [{'s': x, 'p': 'lab:assertedIn', 'o': 'lab:work/stewart2015'} for x in (m, r, c)]}
    meta = B.page_meta({'title': t('title'), 'no': 3, 'slug': SLUG, 'kgid': 'mean-value-theorem', 'refs': ['stewart2015']})
    meta.update(number='03+', date='2027-01-01', language=[L], url=B.SITE + pg(SLUG), suggestedCitation='%s (2027). %s. v1.0.' % ('안상선' if L == 'ko' else 'Ahn Sangsun', t('title')))
    rm = json.loads(re.search(r'id="page-meta">(.*?)</script>', ref, re.S).group(1))
    meta['series'] = rm['series']
    if i:
        meta['creator'] = [{'name': 'Ahn Sangsun', 'role': 'author'}]
        meta['contributor'] = []
    if i: meta['translationOf'] = SLUG + '.html'
    foot = re.search(r'<footer>.*?</footer>', ref, re.S).group(0)
    nx = re.search(r'<div class="nextprev">.*?<a href="04_tangent_ratio.html">(.*?)</a></div>', foot, re.S).group(1)
    pv = re.search(r'<title>(.*?) (?:—|——) ', ref).group(1)
    foot = '<footer><div class="wrap"><div class="nextprev"><a href="%s">← %s</a><a href="%s">%s</a></div>' % (pg(BASE), pv, pg('04_tangent_ratio'), nx) + foot[foot.index('</div>\n<p', foot.index('nextprev')) + 6:]
    o.append(foot)
    o += [B.jscript('page-data', {'quiz': {'q': [{'q': t('q1'), 'o': ['x = 1', 'x = 2', 'x = 4'], 'a': 1, 'why': t('q1w')}, {'q': t('q2'), 'o': t('q2o'), 'a': 1, 'why': t('q2w')}]}}),
          B.jscript('mvt-str', {k: t('w_' + k) for k in ('lo', 'hi', 'ok', 'no', 'corner')}), '<script>%s</script>' % JS,
          B.jscript('kg-raw', kg), B.jscript('kg-ld', B.json_ld(kg, meta), 'application/ld+json'), B.jscript('refs-csl', B.refs_csl(['stewart2015'])), B.jscript('page-meta', meta)]
    o.append(ref[ref.rindex('<script src="assets/sprites'):])
    open(os.path.join(ROOT, pg(SLUG)), 'w', encoding='utf-8').write('\n'.join(o))


for i, L in enumerate(LANGS):
    build(i, L)
print('built', SLUG, len(LANGS))

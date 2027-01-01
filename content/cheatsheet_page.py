"""로피탈 한 장 정리표 (cheatsheet.html) — 시험 전에 저장해 두고 보는 요약 페이지"""
import os


def build(B, chs):
    B.USED.update({('sia', 'e16'), ('robo', 'explain'), ('fly', 'clip'), ('doc', 'judge')})

    def card(n, title, body, link, tone=''):
        return ('<section class="cs-card %s"><h2><span class="cs-n">%d</span>%s</h2>%s'
                '<p class="cs-link"><a href="%s">→ %s</a></p></section>') % (tone, n, title, body, link[0], link[1])

    svg = ('<svg viewBox="0 0 520 210" role="img" aria-label="a에서 함께 0을 지나는 두 곡선과, 확대하면 두 직선으로 보이는 모습" style="width:100%;max-width:520px">'
           '<line x1="10" y1="120" x2="250" y2="120" stroke="#5b6874"/>'
           '<path d="M20,175 C80,150 110,128 130,120 C150,112 190,70 240,30" fill="none" stroke="#c9302c" stroke-width="3"/>'
           '<path d="M20,150 C70,140 110,126 130,120 C160,111 200,98 240,92" fill="none" stroke="#13733a" stroke-width="3"/>'
           '<circle cx="130" cy="120" r="5" fill="#16212b"/><circle cx="130" cy="120" r="26" fill="none" stroke="#a35c00" stroke-dasharray="5 4"/>'
           '<text x="124" y="142" font-size="13">a</text><text x="236" y="26" font-size="13" fill="#c9302c">g</text><text x="242" y="96" font-size="13" fill="#13733a">f</text>'
           '<line x1="156" y1="110" x2="300" y2="40" stroke="#a35c00" stroke-dasharray="5 4"/><line x1="156" y1="132" x2="300" y2="190" stroke="#a35c00" stroke-dasharray="5 4"/>'
           '<rect x="300" y="20" width="210" height="180" rx="10" fill="#fff" stroke="#a35c00" stroke-dasharray="5 4"/>'
           '<line x1="310" y1="110" x2="500" y2="110" stroke="#5b6874"/>'
           '<line x1="340" y1="185" x2="470" y2="35" stroke="#c9302c" stroke-width="3"/><line x1="320" y1="140" x2="490" y2="80" stroke="#13733a" stroke-width="3"/>'
           '<circle cx="405" cy="110" r="5" fill="#16212b"/><text x="312" y="38" font-size="12" fill="#5b6874">확대하면 → 두 직선</text>'
           '<text x="352" y="74" font-size="12" fill="#c9302c">기울기 g′(a)</text><text x="436" y="124" font-size="12" fill="#13733a">기울기 f′(a)</text></svg>')

    cards = [
        card(1, '규칙 — 위는 위끼리, 아래는 아래끼리',
             '<div class="cs-f">lim<sub>x→a</sub> f(x) / g(x) = lim<sub>x→a</sub> f′(x) / g′(x)</div>'
             '<p><b>0/0 또는 ∞/∞일 때만</b>, 그리고 오른쪽 극한이 있을 때만 써요. 분자와 분모를 <b>따로</b> 미분해요. 분수 전체를 미분하는 몫의 미분이 <b>아니에요</b>.</p>'
             '<p class="cs-mini">점검표: ① 부정형인가 ② 미분 가능한가 ③ a 근처에서 g′(x) ≠ 0인가 ④ 미분한 비의 극한이 있는가</p>',
             ('05_lhopital_rule.html', '05장 로피탈의 정리')),
        card(2, '왜 되나 — 확대하면 직선',
             svg + '<p>f(a) = g(a) = 0이면, a 근처에서 두 곡선은 각자의 접선처럼 보여요.</p>'
             '<div class="cs-f">f(x) / g(x) ≈ f′(a)(x − a) / g′(a)(x − a) = f′(a) / g′(a)</div>'
             '<p class="cs-mini">이 그림은 0/0 꼴의 설명이에요. ∞/∞에서도 규칙은 맞지만 이유는 다른 증명(코시 평균값 정리)으로 보장돼요.</p>',
             ('04_tangent_ratio.html', '04장 확대하면 직선')),
        card(3, '예제 0/0 — 두 번 적용',
             '<div class="cs-f">(1 − cos x) / x²  →  sin x / (2x)  →  cos x / 2  =  1/2</div>'
             '<p>한 번 미분해도 <b>또</b> 0/0이라 한 번 더 미분해요. 매번 대입해서, 보통 수가 나오면 바로 멈춰요.</p>'
             '<p class="cs-mini">표로 확인: x = 0.1 → 0.49958, x = 0.01 → 0.4999958</p>',
             ('06_repeat_and_stop.html', '06장 한 번 더 미분')),
        card(4, '예제 ∞/∞ — 자라는 빠르기',
             '<div class="cs-f">ln x / x  →  (1/x) / 1  →  0   (x → ∞)</div>'
             '<p>그래서 x가 ln x보다 빨리 자라요. 자라는 빠르기 순서: <b>ln x &lt; xⁿ &lt; eˣ</b></p>'
             '<p class="cs-mini">회전문 주의: x/√(x² + 1)은 미분할수록 제자리 → x로 나누면 1</p>',
             ('07_infinity_race.html', '07장 무한대 경주')),
        card(5, '다른 꼴 — 먼저 옷을 갈아입히기',
             '<div class="tw"><table class="tb"><thead><tr><th>꼴</th><th>변신</th><th>예</th></tr></thead><tbody>'
             '<tr><td>0 · ∞</td><td>f · g = f / (1/g)</td><td>x · ln x → 0</td></tr>'
             '<tr><td>∞ − ∞</td><td>통분해서 하나의 분수</td><td>1/x − 1/sin x → 0</td></tr>'
             '<tr><td>1^∞, 0⁰, ∞⁰</td><td>ln을 씌운 뒤 로피탈, 끝에 e^(결과)</td><td>(1 + 1/n)ⁿ → e, xˣ → 1</td></tr></tbody></table></div>'
             '<p class="cs-mini">곱·차는 분수 옷, 거듭제곱은 로그 옷.</p>',
             ('08_other_forms.html', '08장 변신시켜 쓰기')),
        card(6, '함정 ⚠️ — 거의 모든 학생이 한 번은 빠지는 곳',
             '<p><b>① 꼴부터 확인.</b> lim<sub>x→0</sub> (x + 1)/(x + 2) = 1/2 (대입하면 끝). 로피탈을 쓰면 1/1 = <b>1</b>이라는 틀린 답이 나와요.</p>'
             '<p><b>② 미분한 비의 극한이 없으면, 규칙은 아무 말도 안 해요.</b> lim<sub>x→∞</sub> (x + sin x)/x = 1인데, 미분한 (1 + cos x)는 극한이 없어요. 「원래도 없다」가 아니에요.</p>'
             '<p class="cs-mini">심화: g′(x) = 0이 끝없이 나오면 미분한 비가 거짓말을 해요(슈톨츠 반례).</p>',
             ('09_mistakes_calc.html', '09장 오답 노트 ①</a> · <a href="10_mistakes_conditions.html">10장 오답 노트 ②'), 'warn'),
    ]
    steps = ('<section class="cs-card wide"><h2><span class="cs-n">7</span>판정 순서 다섯 걸음</h2>'
             '<ol class="cs-steps"><li><b>대입</b> — 보통 수가 나오면 끝</li><li><b>꼴 확인</b> — 0/0, ∞/∞인가? 다른 부정형인가?</li>'
             '<li><b>변신</b> — 필요하면 분수 옷·로그 옷</li><li><b>로피탈</b> — 점검표를 지키며, 매번 대입</li><li><b>숫자로 확인</b> — 적당한 x로 표 (너무 작은 x는 컴퓨터가 속아요)</li></ol>'
             '<p class="cs-link"><a href="12_final_review.html">→ 12장 종합</a> · <a href="11_history_ai.html">11장 컴퓨터의 자릿수 잃기</a></p></section>')

    css = '''<style>
.cs-head{padding:28px 0 6px}.cs-head h1{font-size:30px;margin:6px 0}
.cs-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:16px 0}
.cs-card{min-width:0;background:#fff;border:1px solid var(--rule);border-radius:14px;padding:14px 18px;break-inside:avoid}
.cs-card.wide{grid-column:1/-1}.cs-card.warn{border-color:#e0a2a0;background:#fffafa}
.cs-card h2{font-size:18px;margin:0 0 8px;display:flex;align-items:center;gap:8px}
.cs-n{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:var(--accent);color:#fff;font-size:14px;flex:0 0 26px}
.cs-f{background:var(--panel);border:1px solid var(--rule);border-radius:10px;padding:10px 12px;text-align:center;font-size:18px;margin:8px 0;overflow-wrap:anywhere}
.cs-mini{font-size:14px;color:#4b5a66}.cs-link{font-size:14px;margin:6px 0 0}
.cs-card .tw{overflow:visible}.cs-card .tw table,.cs-card .tb{min-width:0!important;width:100%;table-layout:fixed;font-size:14px}.cs-card .tb td:nth-child(1),.cs-card .tb th:nth-child(1){width:22%}.cs-card .tb td,.cs-card .tb th{white-space:normal;padding:6px 8px}
.cs-steps{margin:4px 0;padding-left:1.4em}.cs-steps li{margin:.3em 0}
.cs-take{background:#fff8e6;border:1px solid #e8c77a;border-radius:12px;padding:12px 16px;margin:14px 0;font-size:16px}
.cs-print{float:right}
@media (max-width:860px){.cs-grid{grid-template-columns:minmax(0,1fr)}.cs-f{font-size:16px}.cs-print{float:none;margin-bottom:8px}}
@page{size:A4;margin:9mm}
@media print{nav.top,#prog,footer,.cs-print,.say,#i18nBanner{display:none!important}body{background:#fff}.wrap{max-width:none!important;width:auto!important;padding:0!important;margin:0!important}
.cs-head{padding:0}.cs-head h1{font-size:21px;margin:2px 0}.cs-head p,.cs-head .kicker{font-size:13.4px;margin:2px 0}
.cs-grid{display:block;columns:2;column-gap:8px;margin:6px 0}.cs-card{box-shadow:none;padding:6px 10px;border-radius:8px;margin:0 0 7px;break-inside:avoid}
.cs-card h2{font-size:15px;margin:0 0 3px}.cs-n{width:20px;height:20px;flex-basis:20px;font-size:12px;print-color-adjust:exact;-webkit-print-color-adjust:exact}
.cs-card p,.cs-card li,.cs-take{font-size:13.4px;line-height:1.42;margin:3px 0}.cs-f{font-size:14px;padding:4px 6px;margin:4px 0}.cs-card .cs-mini,.cs-card .cs-link,.cs-card .tw table,.cs-card .tb{font-size:12.6px;line-height:1.38}
.cs-card .tb td,.cs-card .tb th{padding:2px 6px;line-height:1.35}.cs-card svg{display:block;max-width:330px!important;margin:0 auto}.cs-steps li{margin:1px 0}.cs-take{padding:5px 10px;margin:6px 0}.note{font-size:11px;line-height:1.35;margin:4px 0 0}}
</style>'''
    o = [B.head('로피탈 한 장 정리표 — ' + B.SERIES, '시험 전에 저장해 두고 보는 로피탈의 정리 요약: 규칙, 이유, 두 예제, 다른 꼴, 함정, 판정 순서.', og='img/og/og_12.webp').replace('</head>', css + '\n</head>')]
    o.append('<nav class="top" aria-label="정리표 목차"><a class="logo" href="index.html">로피탈 교실</a><a href="#sheet">정리표</a><a href="12_final_review.html">12장 종합</a><a href="practice/index.html">실전 연습장</a></nav><div id="prog"></div>')
    o.append('<div class="wrap"><header class="cs-head" id="sheet"><button type="button" class="bt cs-print" onclick="window.print()">🖨 인쇄 · PDF로 저장</button>'
             '<div class="kicker">로피탈 교실 · 한 장 정리표</div><h1>0/0에서 막혔다면 — 로피탈 한 장 정리</h1>'
             '<p>12장을 한 장으로 줄였어요. 시험 전에 이 페이지 하나만 다시 보면 돼요. 항목마다 자세히 배운 장으로 가는 길도 붙여 뒀어요.</p>'
             + B.says([('sia', 'e16', '정리 담당 시아예요. 외울 공식은 하나, 확인할 것은 넷. 그게 전부예요.'),
                       ('robo', 'explain', '저처럼 분수만 보면 미분부터 누르지 않게, ⑥번 함정부터 읽어도 좋아요!')]) + '</header>')
    o.append('<div class="cs-grid">' + ''.join(cards) + steps + '</div>')
    o.append('<div class="cs-take"><b>오늘의 한 줄</b> — 로피탈은 <b>0/0, ∞/∞일 때만</b> 쓰는 도구예요. 위는 위끼리, 아래는 아래끼리 따로 미분하고, 다시 대입해 보세요.</div>')
    o.append(B.says([('fly', 'clip', '정리표는 확인용이야. 「왜 되는지」가 흐려지면 04장 확대경부터 다시 봐.'),
                     ('doc', 'judge', '공식은 하나, 판단은 매번. 이것만 기억하면 충분합니다.')]))
    o.append('<p class="note">구성 참고: LOGIC GATE 「Calculus Cheat Sheet — L\'Hôpital\'s Rule」(logicgateplus.com). 원본 그림은 싣지 않고, 로피탈 교실의 내용과 예제로 새로 썼어요. 숫자는 모두 직접 계산해 확인한 값이에요.</p></div>')
    o.append(B.footer_html(('12_final_review.html', '12 종합 — 기말 쪽지시험과 졸업 발표'), ('practice/index.html', '마지막 장 · 실전 연습장'), ''))
    o.append(B.foot_scripts(kg=False))
    open(os.path.join(B.ROOT, 'cheatsheet.html'), 'w', encoding='utf-8').write('\n'.join(o))
    print('built cheatsheet')

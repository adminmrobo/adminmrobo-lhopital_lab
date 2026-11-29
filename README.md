**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 로피탈 교실 — 0/0의 정체를 밝히는 수업

미분이 아직 헷갈리는 학생도 따라올 수 있게 만든 **로피탈의 정리** 연구실 해설 시리즈예요. matharium 「L'Hôpital's Rule」 인포그래픽과 로피탈 오용 사례 정리 글을 바탕으로, 극한 → 0/0 → 기울기·미분 → 접선 근사 → 로피탈의 정리 → 반복·∞/∞·변신 → 오답 노트 두 권 → 역사와 AI 순서로 12장에 나눴어요. 장마다 다른 수업 형식(1:1 토론, 조별 과제, 계산배틀, 발표수업, 역할극, 찬반 토론, 쪽지시험 등)으로 풀었어요.

- 선생님: 박사 · 조교: 초파리 연구원, 주판봇 · 수강생: 인턴 시아, 인턴 모아, 조수 하루, 미공개 X1·X2·X3
- 1조 「분자조」 시아·하루·X1 / 2조 「분모조」 모아·X2·X3 (로피탈은 분자와 분모를 따로 미분하니까요)

**바로 보기:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/ (GitHub Pages를 켜면 열려요)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 목차

| 장 | 제목 | 수업 형식 | 핵심 질문 |
|---|---|---|---|
| 00 | [오리엔테이션](index.html) | 오리엔테이션 | 0 ÷ 0처럼 보이는 식의 진짜 값은 어떻게 알아낼까? 그리고 그 방법은 언제 틀릴까? |
| 01 | [극한 — 가까워지기와 같아지기](01_limits.html) | 첫 강의 + 쪽지시험 | x를 2에 「넣지 않고」 다가가기만 해도, 식의 값이 어디로 가는지 알 수 있을까? |
| 02 | [0/0 수수께끼 — 정해지지 않은 꼴](02_zero_over_zero.html) | 1:1 토론 | 분자도 0, 분모도 0으로 가는 식의 극한은 왜 하나로 정해지지 않을까? |
| 03 | [기울기와 미분 다시 잡기](03_slope_derivative.html) | 조별 과제 | 곡선 위 「한 점」에서의 기울기는, 점이 하나뿐인데 어떻게 잴 수 있을까? |
| 04 | [확대하면 직선 — 접선과 두 함수의 비](04_tangent_ratio.html) | 발표수업 | 두 함수가 같은 점에서 동시에 0이 될 때, 그 근처에서 두 값의 비는 왜 「기울기의 비」와 같아질까? |
| 05 | [로피탈의 정리 — 위아래 따로 미분하기](05_lhopital_rule.html) | 계산배틀 | 0/0이나 ∞/∞인 식의 극한을, 분자와 분모를 따로 미분해서 구해도 되는 건 언제일까? |
| 06 | [한 번 더 미분 — 반복과 멈춤](06_repeat_and_stop.html) | 조별 토론 | 로피탈로 미분했는데도 또 0/0이 나오면 어떻게 할까? 그리고 언제 멈춰야 할까? |
| 07 | [무한대 경주 — ∞/∞와 자라는 속도](07_infinity_race.html) | 계산배틀 | 분자와 분모가 둘 다 끝없이 커질 때, 그 비는 어디로 갈까? 로피탈은 여기서도 쓸 수 있을까? |
| 08 | [변신시켜 쓰기 — 0·∞, 1^∞, ∞−∞](08_other_forms.html) | 역할극 수업 | 0 × ∞나 1^∞처럼 분수가 아닌 부정형은, 어떻게 로피탈을 쓸 수 있는 꼴로 바꿀까? |
| 09 | [오답 노트 ① — 계산 실수형](09_mistakes_calc.html) | 찬반 토론 | 로피탈의 계산이 틀리는 가장 흔한 이유는 무엇이고, 어떤 습관으로 막을 수 있을까? |
| 10 | [오답 노트 ② — 조건 위반형](10_mistakes_conditions.html) | 1:1 토론 | 0/0도 확인하고 절차도 지켰는데, 로피탈이 엉뚱한 결론을 내는 경우는 왜 생길까? |
| 11 | [역사와 AI — 베르누이의 편지에서 컴퓨터까지](11_history_ai.html) | 발표 + 질의응답 | 이 규칙은 왜 로피탈의 이름으로 불릴까? 그리고 컴퓨터와 AI는 「다가갈 때의 값」을 어떻게 다룰까? |
| 12 | [종합 — 기말 쪽지시험과 졸업 발표](12_final_review.html) | 쪽지시험 + 졸업 발표 | 처음 보는 극한 문제를 받았을 때, 어떤 순서로 생각하면 로피탈을 바르게 쓰고 틀리지 않을까? |
| 마지막 장 | [실전 연습장](practice/index.html) | 시뮬레이터 | 드론 속도계 공장 · 복리 은행 · AI 채점실을 운영하며 「다가갈 때의 값」을 직접 다루면? |

기본 과정: 01~07, 09, 11, 12 → 실전 연습장 · 심화: 08, 10 (각 장 3단계는 접어 둠)

## 구성

- `index.html`, `NN_*.html`, `practice/index.html` — 페이지 (외부 라이브러리 없음, 글꼴만 외부 요청, 브라우저 저장소 사용 안 함)
- `assets/` — 공용 스타일(`lab.css`), 캐릭터·용어·퀴즈·대결(`lab.js`), 그림 실험(`widgets.js` ← `assets/src/w1.js, w2.js`), 실전 연습장(`practice.js`), 캐릭터 그림(`sprites.js`), 지식 색인·꾸러미(`js/kgx.js`)
- `content/` — 장별 내용 데이터, `tools/build.py` — 조립 스크립트 (`python3 tools/build.py`)
- `tools/make_covers.py` — 픽셀아트 대체 표지, `tools/check_pages.py` — 헤드리스 크롬 점검(390·1280px, 콘솔 오류, 빈 캐릭터 그림, 대결)
- `img/source/` — 원자료 인포그래픽(사용자 제공), `img/cover/`·`img/og/` — 표지와 공유 미리보기
- `docs/IMG_specs.md` — 표지 현황, `docs/COVER_PROMPTS_lhopital_pixel.md` — 젠스파크용 그림 프롬프트(표지 14 + 설명 그림 12), `docs/WORK_NOTES.md` — 사실 카드·원자료 바로잡기·검산·검증 기록, `docs/PERSONA_REVIEW.md` — 페르소나 검사 결과
- `cover_manifest.json` — 표지·온톨로지 현황판 연결 파일

글 · 안상선 (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (주)M-Robo 대표

---

<a id="en"></a>

# L'Hôpital Class — The lesson that uncovers what 0/0 really is

This is a research-lab explainer series on **L'Hôpital's Rule**, written so that students who find differentiation confusing can still follow. Based on matharium's "L'Hôpital's Rule" infographic and a summary article on L'Hôpital misuse cases, it is split into 12 chapters in this order: limits → 0/0 → slopes and derivatives → tangent approximation → L'Hôpital's Rule → repetition, ∞/∞, and rewriting → two mistake-note volumes → history and AI. Each chapter uses a different class format (1:1 debate, group project, calculation battle, presentation class, role-play, pro/con debate, pop quiz, etc.).

- Teacher: the Doctor · TAs: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, secret X1·X2·X3
- Team 1 "Numerator team": Sia·Haru·X1 / Team 2 "Denominator team": Moa·X2·X3 (because L'Hôpital differentiates numerator and denominator separately)

**View it now:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Automatic switching: on your first visit to a Korean page, if your browser language is a supported one, you are moved to that language edition. If you open a translated URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open directly in that language.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View it now |
|---|---|---|
| 한국어 | `index.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Core question |
|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | How can we find the true value of an expression that looks like 0 ÷ 0? And when does that method fail? |
| 01 | [Limits — getting close and becoming equal](01_limits.en.html) | First lecture + pop quiz | Without plugging in x = 2, can you still tell where the value of the expression is heading as x approaches 2? |
| 02 | [The 0/0 puzzle — an undetermined form](02_zero_over_zero.en.html) | 1:1 debate | Why can't the limit of an expression where both numerator and denominator head to 0 be determined uniquely? |
| 03 | [Rethinking slopes and derivatives](03_slope_derivative.en.html) | Group project | How can we measure the slope at a single point on a curve, when there's only one point? |
| 04 | [Zoom in and it's a straight line — tangents and the ratio of two functions](04_tangent_ratio.en.html) | Presentation class | When two functions both reach 0 at the same point, why does their ratio near that point equal the ratio of their slopes? |
| 05 | [L'Hôpital's Rule — differentiate top and bottom separately](05_lhopital_rule.en.html) | Calculation battle | When is it valid to find the limit of a 0/0 or ∞/∞ expression by differentiating numerator and denominator separately? |
| 06 | [Differentiate once more — repetition and stopping](06_repeat_and_stop.en.html) | Group discussion | What if you apply L'Hôpital and still get 0/0? And when should you stop? |
| 07 | [The infinity race — ∞/∞ and growth speeds](07_infinity_race.en.html) | Calculation battle | When both the numerator and denominator grow endlessly, where does their ratio go? Can L'Hôpital be used here too? |
| 08 | [Rewrite to fit — 0·∞, 1^∞, ∞−∞](08_other_forms.en.html) | Role-play class | How can indeterminate forms that aren't fractions, like 0 × ∞ or 1^∞, be turned into a form where L'Hôpital can be used? |
| 09 | [Mistake notes ① — calculation slips](09_mistakes_calc.en.html) | Pro/con debate | Why does L'Hôpital's rule go wrong most often in calculations, and what habit prevents it? |
| 10 | [Mistake notes ② — violated conditions](10_mistakes_conditions.en.html) | 1:1 debate | Even when you've confirmed 0/0 and followed the procedure, why does L'Hôpital sometimes give a wrong conclusion? |
| 11 | [History and AI — from Bernoulli's letter to computers](11_history_ai.en.html) | Presentation + Q&A | Why is this rule named after L'Hôpital? And how do computers and AI handle the "value when approaching"? |
| 12 | [Synthesis — the final quiz and graduation presentation](12_final_review.en.html) | Pop quiz + graduation presentation | When handed an unfamiliar limit problem, what order of thinking lets you apply L'Hôpital correctly without mistakes? |
| Final chapter | [Practice workshop](practice/index.en.html) | Simulator | Run a drone speedometer factory, a compound interest bank, and an AI grading room, and work directly with "the value when approaching"? |

Basic track: 01–07, 09, 11, 12 → practice workshop · Advanced: 08, 10 (the 3-step sections in each chapter are collapsed)

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, glossary, quizzes, and battles (`lab.js`), picture experiments (`widgets.js` ← `assets/src/w1.js, w2.js`), practice workshop (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`)
- `tools/make_covers.py` — pixel-art replacement covers; `tools/check_pages.py` — headless Chrome checks (390 and 1280px, console errors, empty character art, battles)
- `img/source/` — source infographic (supplied by the user); `img/cover/` and `img/og/` — covers and share previews
- `docs/IMG_specs.md` — cover status; `docs/COVER_PROMPTS_lhopital_pixel.md` — image prompts for Genspark (14 covers + 12 explanatory images); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and verification records; `docs/PERSONA_REVIEW.md` — persona review results
- `cover_manifest.json` — link file for the cover and ontology status board

Written by Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · CEO, M-Robo Inc.

---

<a id="zh"></a>

# 洛必达教室 — 揭开 0/0 真面目的课

这是为了让对微分仍感到困惑的学生也能跟上而制作的**洛必达法则**研究室讲解系列。以 matharium「L'Hôpital's Rule」信息图和洛必达误用案例整理文章为基础，按 极限 → 0/0 → 斜率与导数 → 切线近似 → 洛必达法则 → 重复、∞/∞与变形 → 两本错题本 → 历史与AI 的顺序分为12章。每章采用不同的授课形式（1对1讨论、小组作业、计算对决、展示课、角色扮演、正反方辩论、小测验等）。

- 教授：博士 · 助教：果蝇研究员、算盘宝 · 学员：实习生西娅、实习生茉雅、助手小Haru、未公开 X1·X2·X3
- 第1组「分子组」西娅·小Haru·X1 / 第2组「分母组」茉雅·X2·X3（因为洛必达法则是分别对分子和分母求导的）

**直接查看：** https://adminmrobo.github.io/adminmrobo-lhopital_lab/（开启 GitHub Pages 后即可访问）

## 语言

本系列有韩语原版和6种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文网址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 章 | 标题 | 授课形式 | 核心问题 |
|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | 看起来像 0 ÷ 0 的式子，真正的值该怎么求？而这个方法又在什么时候会出错？ |
| 01 | [极限 — 无限接近与最终相等](01_limits.zh.html) | 开场讲解 + 小测验 | 不把x代入2，只让它不断靠近，能知道式子的值会趋向哪里吗？ |
| 02 | [0/0之谜 — 不确定的形式](02_zero_over_zero.zh.html) | 1对1讨论 | 分子和分母都趋向 0 的式子，为什么极限不能唯一确定？ |
| 03 | [重新理解斜率与导数](03_slope_derivative.zh.html) | 小组作业 | 曲线上“一个点”的斜率，只有一个点，怎么测量？ |
| 04 | [放大即为直线 — 切线与两个函数之比](04_tangent_ratio.zh.html) | 展示课 | 两个函数在同一点同时为0时，它们附近两个值之比为什么会等于“斜率之比”？ |
| 05 | [洛必达法则 — 分子分母分别求导](05_lhopital_rule.zh.html) | 计算对决 | 对于 0/0 或 ∞/∞ 形式的极限,什么时候可以分别对分子和分母求导再求极限? |
| 06 | [再求一次导 — 重复与停止](06_repeat_and_stop.zh.html) | 小组讨论 | 用洛必达求导后仍是0/0，该怎么办？什么时候该停止？ |
| 07 | [无穷大竞赛 — ∞/∞与增长速度](07_infinity_race.zh.html) | 计算对决 | 分子与分母都无限增大时，它们的比会趋向何处？洛必达在这里也能用吗？ |
| 08 | [变形后使用 — 0·∞、1^∞、∞−∞](08_other_forms.zh.html) | 角色扮演课 | 像0 × ∞或1^∞这样不是分数的不定式，怎样变形成能用洛必达的形式？ |
| 09 | [错题本① — 计算失误型](09_mistakes_calc.zh.html) | 正反方辩论 | 洛必达计算出错最常见的原因是什么？用什么习惯可以避免？ |
| 10 | [错题本② — 违反条件型](10_mistakes_conditions.zh.html) | 1对1讨论 | 0/0 也确认了，步骤也遵守了，洛必达为什么还会得出荒谬的结论？ |
| 11 | [历史与AI — 从伯努利的信到计算机](11_history_ai.zh.html) | 展示 + 问答 | 这条法则为什么以洛必达之名流传？而电脑和 AI 又如何处理「逼近时的值」？ |
| 12 | [综合 — 期末小测验与毕业报告](12_final_review.zh.html) | 小测验 + 毕业报告 | 遇到从未见过的极限题时，按怎样的顺序思考，才能正确使用洛必达法则而不出错？ |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | 经营无人机测速工厂、复利银行、AI评分室，亲手处理「趋近时的值」会怎样？ |

基础路线：01~07、09、11、12 → 实战练习场 · 进阶：08、10（每章的3个步骤均已折叠）

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 共用样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图像实验（`widgets.js` ← `assets/src/w1.js, w2.js`）、实战练习场（`practice.js`）、角色图（`sprites.js`）、知识索引·打包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`）
- `tools/make_covers.py` — 像素风替代封面，`tools/check_pages.py` — 无头Chrome检查（390·1280px、控制台错误、空角色图、对决）
- `img/source/` — 原始信息图（用户提供），`img/cover/`·`img/og/` — 封面与分享预览图
- `docs/IMG_specs.md` — 封面现状，`docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark 用图提示词（封面14 + 说明图12），`docs/WORK_NOTES.md` — 事实卡、原始资料修正、验算与验证记录，`docs/PERSONA_REVIEW.md` — 角色检查结果
- `cover_manifest.json` — 连接封面与本体现状看板的文件

撰文 · 安相善（https://adminmrobo.github.io/who_am_i/who_am_i.html）· M-Robo 公司 CEO

---

<a id="ja"></a>

# ロピタル教室 — 0/0の正体を明かす授業

微分がまだ混乱しやすい学生にもついてこられるように作った、**ロピタルの定理**の研究室解説シリーズです。matharium「L'Hôpital's Rule」インフォグラフィックとロピタルの誤用事例のまとめ記事を土台に、極限 → 0/0 → 傾きと微分 → 接線近似 → ロピタルの定理 → 繰り返し・∞/∞・作り替え → 間違いノート2冊 → 歴史とAI の順に12章へ分けました。各章は授業形式（1対1の討論、班ごとの課題、計算バトル、発表授業、ロールプレイ、賛否討論、小テストなど）を変えて進めます。

- 先生: 博士 · 助教: ショウジョウバエ研究員、アバボット · 受講生: インターンのシア、インターンのモア、助手のハル、未公開 X1・X2・X3
- 1班「分子班」シア・ハル・X1 / 2班「分母班」モア・X2・X3（ロピタルは分子と分母を別々に微分するからです）

**すぐ見る:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html （GitHub Pagesを有効にすると開けます）

## 言語

このシリーズは韓国語の原本と、外国語版6つで読めます。

- 選び方: 画面最上部のメニューにある🌐言語選択の箱、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版に移動します。翻訳版のURLから入った場合はそのまま開きます。
- URLの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形式です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 章 | タイトル | 授業形式 | 中心の問い |
|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | 0 ÷ 0のように見える式の本当の値は、どうやって求めるのだろうか？ そして、その方法はいつ間違えるのだろうか？ |
| 01 | [極限 — 近づくことと等しくなること](01_limits.ja.html) | 最初の講義 + 小テスト | xを2に「入れずに」近づけるだけで、式の値がどこへ向かうかわかるだろうか？ |
| 02 | [0/0のなぞ — 決まらない形](02_zero_over_zero.ja.html) | 1対1の討論 | 分子も0、分母も0へ向かう式の極限は、なぜ一つに決まらないのか？ |
| 03 | [傾きと微分を組み直す](03_slope_derivative.ja.html) | 班ごとの課題 | 曲線上の「一点」での傾きは、点が一つしかないのにどうやって測れるのか？ |
| 04 | [拡大すると直線 — 接線と2つの関数の比](04_tangent_ratio.ja.html) | 発表授業 | 二つの関数が同じ点で同時に 0 になるとき、その近くで二つの値の比はなぜ「傾きの比」と同じになるのか？ |
| 05 | [ロピタルの定理 — 上と下を別々に微分する](05_lhopital_rule.ja.html) | 計算バトル | 0/0や∞/∞の式の極限を、分子と分母を別々に微分して求めてよいのはいつだろうか？ |
| 06 | [もう一度微分 — 繰り返しと止めどき](06_repeat_and_stop.ja.html) | 班ごとの討論 | ロピタルで微分したのに、まだ0/0になったらどうする？ そしていつ止めるべきだろうか？ |
| 07 | [無限大の競争 — ∞/∞と伸びる速さ](07_infinity_race.ja.html) | 計算バトル | 分子と分母がともに果てしなく大きくなるとき、その比はどこへ向かうのか？ ロピタルはここでも使えるのか？ |
| 08 | [作り替えて書く — 0·∞, 1^∞, ∞−∞](08_other_forms.ja.html) | ロールプレイ授業 | 0 × ∞ や 1^∞ のように分数ではない不定形は、どうすればロピタルを使える形に変えられるか？ |
| 09 | [間違いノート① — 計算ミス型](09_mistakes_calc.ja.html) | 賛否討論 | ロピタルの計算が間違う最もよくある理由は何で、どんな習慣で防げるだろうか？ |
| 10 | [間違いノート② — 条件違反型](10_mistakes_conditions.ja.html) | 1対1の討論 | 0/0も確認し、手順も守ったのに、ロピタルが間違った結論を出すのはなぜ起きるのか？ |
| 11 | [歴史とAI — ベルヌーイの手紙からコンピュータまで](11_history_ai.ja.html) | 発表 + 質疑応答 | このルールはなぜロピタルの名前で呼ばれるのか? そして、コンピュータと AI は「近づいていく先の値」をどう扱うのか? |
| 12 | [総合 — 期末の小テストと卒業発表](12_final_review.ja.html) | 小テスト + 卒業発表 | 初めて見る極限の問題を受けたとき、どんな順序で考えれば、ロピタルを正しく使え、間違えずに済むでしょうか? |
| 最後の章 | [実践演習場](practice/index.ja.html) | シミュレーター | ドローン速度計工場 · 複利銀行 · AI採点室を運営しながら「近づくときの値」を直接扱うと？ |

基本コース: 01〜07, 09, 11, 12 → 実践演習場 · 応用: 08, 10（各章の3ステップは折りたたんであります）

## 構成

- `index.html`, `NN_*.html`, `practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザの保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1.js, w2.js`）、実践演習場（`practice.js`）、キャラクター画像（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）
- `tools/make_covers.py` — ピクセルアート代替の表紙、`tools/check_pages.py` — ヘッドレスChromeによる点検（390・1280px、コンソールエラー、空のキャラクター画像、対決）
- `img/source/` — 原資料のインフォグラフィック（ユーザー提供）、`img/cover/`・`img/og/` — 表紙と共有プレビュー
- `docs/IMG_specs.md` — 表紙の現状、`docs/COVER_PROMPTS_lhopital_pixel.md` — ジェンスパーク用の画像プロンプト（表紙14 + 説明画像12）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・検証の記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査の結果
- `cover_manifest.json` — 表紙・オントロジー現況ボードの接続ファイル

文 · アン・サンソン (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (株)M-Robo 代表

---

<a id="uz"></a>

# L'Hôpital darsxonasi — 0/0 sirini ochadigan dars

Hosila hali chalkash bo'lgan talabalar ham tushunishi uchun tayyorlangan **L'Hôpital teoremasi** bo'yicha ilmiy-tadqiqot seriyasi. matharium «L'Hôpital's Rule» infografikasi va L'Hôpital qoidasini noto'g'ri qo'llash bo'yicha matn asosida: limit → 0/0 → og'ish va hosila → urinma yaqinlashishi → L'Hôpital teoremasi → takrorlash, ∞/∞ va shaklni o'zgartirish → ikkita xatolar daftari → tarix va AI tartibida 12 bobga bo'lingan. Har bobda boshqacha dars shakli (1:1 munozara, guruh topshirig'i, hisoblash bellashuvi, taqdimot darsi, rolli o'yin, ha/yo'q munozarasi, viktorina va boshqalar) ishlatilgan.

- Doktor: Doktor · Yordamchilar: Meva pashshasi tadqiqotchisi, AbaBot · Talabalar: stajyor Sia, stajyor Moa, yordamchi Haru, nomalum X1·X2·X3
- 1-guruh «surat guruhi»: Sia·Haru·X1 / 2-guruh «maxraj guruhi»: Moa·X2·X3 (L'Hôpital surat va maxrajni alohida differensiallaydi)

**Bevosita ko'rish:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriyani koreys tilidagi asl nusxada va 6 ta tarjimada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys tilidagi sahifaga birinchi marta kirsangiz va brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi sahifaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shilsa, o'sha tilda darhol ochiladi.
- Tarjima fayllari `nom.til_kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita ko'rish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Asosiy savol |
|---|---|---|---|
| 00 | [Oriyentatsiya](index.uz.html) | Oriyentatsiya | 0 ÷ 0 ko'rinishidagi ifodaning haqiqiy qiymatini qanday topamiz? Va bu usul qachon xato beradi? |
| 01 | [Limit — yaqinlashish va tenglashish](01_limits.uz.html) | Birinchi ma'ruza + test | x ni 2 ga «qo'ymasdan» yaqinlashtirsangiz ham, ifodaning qiymati qayerga intilishini bilish mumkinmi? |
| 02 | [0/0 topishmog'i — aniqlanmagan ko'rinish](02_zero_over_zero.uz.html) | 1:1 munozara | Surat ham, maxraj ham 0 ga intilsa, ifodaning limiti nega yagona bo'lib chiqmaydi? |
| 03 | [Og'ish va hosilani qayta tushunish](03_slope_derivative.uz.html) | Guruh topshirig'i | Egri chiziqdagi «bitta nuqta»da og'ishni, nuqta yagona bo'lsa, qanday o'lchash mumkin? |
| 04 | [Kattalashtirsang — to'g'ri chiziq: urinma va ikki funksiya nisbati](04_tangent_ratio.uz.html) | Taqdimot darsi | Ikki funksiya bir nuqtada bir vaqtda 0 bo'lganda, o'sha yaqinda ularning qiymatlari nisbati nega «og'ishlar nisbati»ga teng bo'ladi? |
| 05 | [L'Hôpital teoremasi — surat va maxrajni alohida differensiallash](05_lhopital_rule.uz.html) | Hisoblash bellashuvi | 0/0 yoki ∞/∞ ko'rinishdagi limitni surat va maxrajni alohida differensiallab hisoblash qachon mumkin? |
| 06 | [Yana bir marta differensiallash — takrorlash va to'xtash](06_repeat_and_stop.uz.html) | Guruh munozarasi | L'Hôpital bilan differensiallagandan keyin ham yana 0/0 chiqsa nima qilamiz? Qachon to'xtash kerak? |
| 07 | [Cheksizlik poygasi — ∞/∞ va o'sish tezligi](07_infinity_race.uz.html) | Hisoblash bellashuvi | Surat va maxraj ikkalasi cheksiz ortganda, ularning nisbati qayerga boradi? Bu yerda ham L'Hôpital ishlaydimi? |
| 08 | [Shaklini o'zgartirib yozish — 0·∞, 1^∞, ∞−∞](08_other_forms.uz.html) | Rolli o'yin darsi | 0 × ∞ yoki 1^∞ kabi kasr bo'lmagan aniqlanmagan ko'rinishlarni L'Hôpital qo'llanadigan shaklga qanday keltirish mumkin? |
| 09 | [Xatolar daftari ① — hisoblash xatolari](09_mistakes_calc.uz.html) | Ha/yo'q munozarasi | L'Hôpital hisobida eng ko'p uchraydigan xato sabablari qanday va ularni qanday odat bilan oldini olish mumkin? |
| 10 | [Xatolar daftari ② — shartlar buzilishi](10_mistakes_conditions.uz.html) | 1:1 munozara | 0/0 ekanini tekshirib, qadamlarni ham to'g'ri bajarsangiz ham, L'Hôpital nega noto'g'ri natija berishi mumkin? |
| 11 | [Tarix va AI — Bernulli xatidan kompyuterigacha](11_history_ai.uz.html) | Taqdimot + savol-javob | Bu qoida nega L'Hôpital nomi bilan ataladi? Kompyuter va AI «yaqinlashgandagi qiymat»ni qanday hal qiladi? |
| 12 | [Yakun — yakuniy test va bitiruv taqdimoti](12_final_review.uz.html) | Test + bitiruv taqdimoti | Ilgari ko'rilmagan limit masalasi berilganda, L'Hôpital'ni to'g'ri va xatosiz qo'llash uchun qanday tartibda fikrlash kerak? |
| Oxirgi bob | [Amaliy mashg'ulot xonasi](practice/index.uz.html) | Simulyator | Dron tezlik o'lchagich zavodi, murakkab foiz banki va AI baholash xonasini boshqarib, «yaqinlashgandagi qiymat»ni bevosita hal qilsak? |

Asosiy kurs: 01–07, 09, 11, 12 → amaliy mashg'ulot xonasi · Chuqur kurs: 08, 10 (har bobdagi 3-bosqich yig'ilgan holda)

## Tuzilma

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan yuklanadi, brauzer xotirasidan foydalanilmaydi)
- `assets/` — umumiy uslub (`lab.css`), personajlar, atamalar, viktorina va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1.js, w2.js`), amaliy mashg'ulot xonasi (`practice.js`), personaj rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar mazmuni ma'lumotlari, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`)
- `tools/make_covers.py` — piksel-art muqova zaxirasi, `tools/check_pages.py` — headless Chrome tekshiruvi (390·1280px, konsol xatolari, bo'sh personaj rasmlari, bellashuv)
- `img/source/` — asl infografika (foydalanuvchi taqdim etgan), `img/cover/`·`img/og/` — muqovalar va ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqovalar holati, `docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark uchun rasm so'rovlari (muqova 14 + tushuntirish rasmi 12), `docs/WORK_NOTES.md` — faktlar kartasi, asl manbani tuzatish, tekshiruv va sinov yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi natijalari
- `cover_manifest.json` — muqovalar va onto-holat jadvali uchun bog'lovchi fayl

Muallif · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · M-Robo kompaniyasi rahbari

---

<a id="ru"></a>

# Кабинет Лопиталя — урок о сущности 0/0

Серия исследовательских разборов **правила Лопиталя**, рассчитанная даже на тех, кому производная пока непонятна. Основана на инфографике matharium «L'Hôpital's Rule» и статье о типичных ошибках применения правила Лопиталя. Разделена на 12 глав: пределы → 0/0 → наклон и производная → касательная и приближение → правило Лопиталя → повторение, ∞/∞ и преобразования → два разбора ошибок → история и ИИ. В каждой главе свой формат занятий (дискуссия 1 на 1, групповое задание, битва вычислений, доклад, ролевая игра, дебаты, квиз и др.).

- Доктор — учитель · Исследователь-дрозофила, АбаБот — ассистенты · Студенты: стажёры Сия и Моа, ассистент Хару, неизвестные X1·X2·X3
- 1 группа «числительная»: Сия, Хару, X1 / 2 группа «знаменательная»: Моа, X2, X3 (правило Лопиталя дифференцирует числитель и знаменатель отдельно)

**Открыть сразу:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Эта серия доступна на корейском языке (оригинал) и на шести иностранных языках.

- Как выбрать: в верхнем меню выберите окно 🌐 «Язык» или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, страница откроется сразу.
- Чтобы сразу открыть страницу на нужном языке, добавьте в конец адреса что-то вроде `?lang=en`.
- Файлы переводов имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятий | Ключевой вопрос |
|---|---|---|---|
| 00 | [Вводное занятие](index.ru.html) | Вводное занятие | Как найти истинное значение выражения, похожего на 0 ÷ 0? И когда этот способ даёт сбой? |
| 01 | [Пределы — приближение и совпадение](01_limits.ru.html) | Вводная лекция + короткий тест | Можно ли понять, к чему стремится значение выражения, если не подставлять x = 2, а только приближаться? |
| 02 | [Загадка 0/0 — неопределённый вид](02_zero_over_zero.ru.html) | Дискуссия 1 на 1 | Почему предел выражения, у которого и числитель, и знаменатель стремятся к нулю, не определяется однозначно? |
| 03 | [Наклон и производная заново](03_slope_derivative.ru.html) | Групповое задание | Как измерить наклон в «одной точке» кривой, если точка всего одна? |
| 04 | [Увеличиваем — прямая: касательная и отношение двух функций](04_tangent_ratio.ru.html) | Доклад | Если две функции одновременно обращаются в 0 в одной точке, почему отношение двух значений рядом с ней совпадает с «отношением наклонов»? |
| 05 | [Правило Лопиталя — дифференцируем числитель и знаменатель отдельно](05_lhopital_rule.ru.html) | Битва вычислений | Когда можно найти предел выражения вида 0/0 или ∞/∞, дифференцируя числитель и знаменатель по отдельности? |
| 06 | [Ещё одна производная — повторение и остановка](06_repeat_and_stop.ru.html) | Групповое обсуждение | Что делать, если после дифференцирования по Лопиталю снова получилось 0/0? И когда остановиться? |
| 07 | [Гонка бесконечностей — ∞/∞ и скорости роста](07_infinity_race.ru.html) | Битва вычислений | Что происходит, когда числитель и знаменатель оба бесконечно растут? Куда стремится отношение? Работает ли здесь Лопиталь? |
| 08 | [Преобразование к нужному виду — 0·∞, 1^∞, ∞−∞](08_other_forms.ru.html) | Ролевая игра | Как превратить неопределённости вроде 0 × ∞ или 1^∞, которые не являются дробями, в вид, где можно применить правило Лопиталя? |
| 09 | [Разбор ошибок ① — вычислительные ошибки](09_mistakes_calc.ru.html) | Дебаты «за и против» | Какая самая частая причина ошибок в вычислениях при применении правила Лопиталя и какой привычкой их можно избежать? |
| 10 | [Разбор ошибок ② — нарушение условий](10_mistakes_conditions.ru.html) | Дискуссия 1 на 1 | Даже если проверили 0/0 и соблюли процедуру, почему правило Лопиталя иногда выдаёт неверный результат? |
| 11 | [История и ИИ — от письма Бернулли до компьютеров](11_history_ai.ru.html) | Доклад + вопросы | Почему правило называется именем Лопиталя? И как компьютер и ИИ работают со значением «при приближении»? |
| 12 | [Итоги — финальный квиз и защита проекта](12_final_review.ru.html) | Квиз + защита проекта | Получив незнакомую задачу на предел, в каком порядке стоит рассуждать, чтобы правильно применить правило Лопиталя и не ошибиться? |
| Последняя глава | [Практический полигон](practice/index.ru.html) | Симулятор | Что будет, если управлять заводом измерения скорости дронов, банком сложных процентов и центром проверки ИИ, работая со значением «при приближении» на практике? |

Базовый курс: 01–07, 09, 11, 12 → практический полигон · Углублённый: 08, 10 (три шага в каждой главе свёрнуты)

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешние запросы только для шрифтов, хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, квизы и битвы (`lab.js`), рисунки-опыты (`widgets.js` ← `assets/src/w1.js, w2.js`), практический полигон (`practice.js`), рисунки персонажей (`sprites.js`), индекс знаний и пакет (`js/kgx.js`)
- `content/` — данные контента по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`)
- `tools/make_covers.py` — пиксель-арт обложки-заменители, `tools/check_pages.py` — проверка в headless Chrome (390·1280 px, ошибки консоли, пустые рисунки персонажей, битвы)
- `img/source/` — исходные инфографики (предоставлены пользователем), `img/cover/`·`img/og/` — обложки и превью для публикации
- `docs/IMG_specs.md` — статус обложек, `docs/COVER_PROMPTS_lhopital_pixel.md` — промпты для рисунков (14 обложек + 12 иллюстраций), `docs/WORK_NOTES.md` — карточки фактов, исправления исходного материала, проверки расчётов и журнал верификации, `docs/PERSONA_REVIEW.md` — результаты проверки персонажей
- `cover_manifest.json` — файл связи для статуса обложек и онтологии

Автор · Ан Сансун (https://adminmrobo.github.io/who_am_i/who_am_i.html) · генеральный директор M-Robo

---

<a id="vi"></a>

# Lớp L'Hôpital — Bài giảng làm rõ bản chất của 0/0

Đây là loạt bài giải thích trong phòng nghiên cứu về **định lý L'Hôpital**, được viết để cả những học viên còn chưa rõ về đạo hàm vẫn có thể theo kịp. Dựa trên infographic «L'Hôpital's Rule» của matharium và bài tổng hợp các ví dụ dùng sai quy tắc L'Hôpital, nội dung được chia thành 12 chương theo thứ tự: giới hạn → 0/0 → độ dốc và đạo hàm → xấp xỉ tiếp tuyến → định lý L'Hôpital → lặp, ∞/∞ và biến đổi → hai sổ lỗi → lịch sử và AI. Mỗi chương dùng một hình thức lớp học khác nhau (tranh luận 1:1, bài tập nhóm, đấu tính toán, thuyết trình, nhập vai, tranh luận đúng sai, kiểm tra ngắn, v.v.).

- Giảng viên: Tiến sĩ · Trợ giảng: Nhà nghiên cứu Ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, Bí mật X1·X2·X3
- Nhóm 1 «nhóm tử số» Sia·Haru·X1 / Nhóm 2 «nhóm mẫu số» Moa·X2·X3 (vì L'Hôpital lấy đạo hàm riêng tử và mẫu)

**Xem ngay:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html (mở khi bật GitHub Pages)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là một ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản dịch tương ứng. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp học | Câu hỏi cốt lõi |
|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | Làm sao tìm được giá trị thật của biểu thức trông như 0 ÷ 0? Và phương pháp đó khi nào thì sai? |
| 01 | [Giới hạn — tiến lại gần và tiến tới cùng một giá trị](01_limits.vi.html) | Bài giảng mở đầu + kiểm tra ngắn | Không cần thay x = 2 vào, chỉ cần tiến dần tới 2, liệu có biết giá trị của biểu thức sẽ đi về đâu không? |
| 02 | [Bài toán 0/0 — dạng không xác định](02_zero_over_zero.vi.html) | Tranh luận 1:1 | Vì sao giới hạn của biểu thức mà cả tử lẫn mẫu đều tiến về 0 không được xác định duy nhất? |
| 03 | [Nhìn lại độ dốc và đạo hàm](03_slope_derivative.vi.html) | Bài tập nhóm | Độ dốc tại «một điểm» trên đường cong — nếu chỉ có một điểm thì đo bằng cách nào? |
| 04 | [Phóng to thì thành đường thẳng — tiếp tuyến và tỉ số hai hàm số](04_tangent_ratio.vi.html) | Buổi thuyết trình | Khi hai hàm cùng bằng 0 tại một điểm, vì sao tỉ lệ giá trị gần đó lại bằng “tỉ lệ độ dốc”? |
| 05 | [Định lý L'Hôpital — lấy đạo hàm riêng tử và mẫu](05_lhopital_rule.vi.html) | Đấu tính toán | Khi nào thì có thể tính giới hạn của biểu thức dạng 0/0 hoặc ∞/∞ bằng cách đạo hàm riêng tử và mẫu? |
| 06 | [Lấy đạo hàm thêm lần nữa — lặp và dừng](06_repeat_and_stop.vi.html) | Tranh luận nhóm | Đã đạo hàm theo L'Hôpital mà vẫn 0/0 thì làm sao? Và khi nào thì nên dừng? |
| 07 | [Cuộc đua vô cực — ∞/∞ và tốc độ tăng trưởng](07_infinity_race.vi.html) | Đấu tính toán | Khi cả tử và mẫu đều tăng vô hạn, tỉ số của chúng sẽ đi về đâu? L'Hôpital có dùng được ở đây không? |
| 08 | [Biến đổi để dùng — 0·∞, 1^∞, ∞−∞](08_other_forms.vi.html) | Lớp nhập vai | Những dạng vô định không phải phân số như 0 × ∞ hay 1^∞ sẽ được biến đổi thế nào để áp dụng được L'Hôpital? |
| 09 | [Sổ lỗi ① — lỗi tính toán](09_mistakes_calc.vi.html) | Tranh luận đúng sai | Nguyên nhân phổ biến nhất khiến phép tính L'Hôpital sai là gì, và có thể phòng tránh bằng thói quen nào? |
| 10 | [Sổ lỗi ② — vi phạm điều kiện](10_mistakes_conditions.vi.html) | Tranh luận 1:1 | Dù đã kiểm tra 0/0 và làm đúng quy trình, vì sao L'Hôpital vẫn có thể cho kết luận sai? |
| 11 | [Lịch sử và AI — từ lá thư của Bernoulli đến máy tính](11_history_ai.vi.html) | Thuyết trình + hỏi đáp | Vì sao quy tắc này mang tên L'Hôpital? Và máy tính với AI xử lý "giá trị khi tiến gần" như thế nào? |
| 12 | [Tổng hợp — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](12_final_review.vi.html) | Kiểm tra ngắn + thuyết trình tốt nghiệp | Khi gặp một bài toán giới hạn lạ, nên suy nghĩ theo thứ tự nào để dùng L'Hôpital đúng và không sai? |
| Chương cuối | [Phòng luyện tập thực hành](practice/index.vi.html) | Mô phỏng | Nếu vận hành xưởng đo tốc độ drone, ngân hàng lãi kép và phòng chấm điểm AI để trực tiếp xử lý «giá trị khi tiến gần» thì sao? |

Lộ trình cơ bản: 01~07, 09, 11, 12 → phòng luyện tập thực hành · Nâng cao: 08, 10 (3 bước trong mỗi chương được gấp lại)

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đấu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1.js, w2.js`), phòng luyện tập (`practice.js`), tranh nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script lắp ráp (`python3 tools/build.py`)
- `tools/make_covers.py` — ảnh bìa pixel art thay thế, `tools/check_pages.py` — kiểm tra bằng Chrome không giao diện (390·1280px, lỗi console, tranh nhân vật trống, đấu)
- `img/source/` — infographic gốc (do người dùng cung cấp), `img/cover/`·`img/og/` — ảnh bìa và ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — hiện trạng ảnh bìa, `docs/COVER_PROMPTS_lhopital_pixel.md` — prompt vẽ cho Genspark (14 ảnh bìa + 12 hình minh họa), `docs/WORK_NOTES.md` — thẻ sự kiện·sửa tài liệu gốc·kiểm tra lại·ghi chép xác minh, `docs/PERSONA_REVIEW.md` — kết quả kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết cho bảng theo dõi ảnh bìa và ontology

Biên soạn · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · Giám đốc điều hành M-Robo

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# L'Hôpital Class — The lesson that uncovers what 0/0 really is

This is a research-lab explainer series on **L'Hôpital's Rule**, written so that students who find differentiation confusing can still follow. Based on matharium's "L'Hôpital's Rule" infographic and a summary article on L'Hôpital misuse cases, it is split into 12 chapters in this order: limits → 0/0 → slopes and derivatives → tangent approximation → L'Hôpital's Rule → repetition, ∞/∞, and rewriting → two mistake-note volumes → history and AI. Each chapter uses a different class format (1:1 debate, group project, calculation battle, presentation class, role-play, pro/con debate, pop quiz, etc.).

- Teacher: the Doctor · TAs: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, secret X1·X2·X3
- Team 1 "Numerator team": Sia·Haru·X1 / Team 2 "Denominator team": Moa·X2·X3 (because L'Hôpital differentiates numerator and denominator separately)

**View it now:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Automatic switching: on your first visit to a Korean page, if your browser language is a supported one, you are moved to that language edition. If you open a translated URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open directly in that language.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View it now |
|---|---|---|
| 한국어 | `index.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Core question |
|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | How can we find the true value of an expression that looks like 0 ÷ 0? And when does that method fail? |
| 01 | [Limits — getting close and becoming equal](01_limits.en.html) | First lecture + pop quiz | Without plugging in x = 2, can you still tell where the value of the expression is heading as x approaches 2? |
| 02 | [The 0/0 puzzle — an undetermined form](02_zero_over_zero.en.html) | 1:1 debate | Why can't the limit of an expression where both numerator and denominator head to 0 be determined uniquely? |
| 03 | [Rethinking slopes and derivatives](03_slope_derivative.en.html) | Group project | How can we measure the slope at a single point on a curve, when there's only one point? |
| 04 | [Zoom in and it's a straight line — tangents and the ratio of two functions](04_tangent_ratio.en.html) | Presentation class | When two functions both reach 0 at the same point, why does their ratio near that point equal the ratio of their slopes? |
| 05 | [L'Hôpital's Rule — differentiate top and bottom separately](05_lhopital_rule.en.html) | Calculation battle | When is it valid to find the limit of a 0/0 or ∞/∞ expression by differentiating numerator and denominator separately? |
| 06 | [Differentiate once more — repetition and stopping](06_repeat_and_stop.en.html) | Group discussion | What if you apply L'Hôpital and still get 0/0? And when should you stop? |
| 07 | [The infinity race — ∞/∞ and growth speeds](07_infinity_race.en.html) | Calculation battle | When both the numerator and denominator grow endlessly, where does their ratio go? Can L'Hôpital be used here too? |
| 08 | [Rewrite to fit — 0·∞, 1^∞, ∞−∞](08_other_forms.en.html) | Role-play class | How can indeterminate forms that aren't fractions, like 0 × ∞ or 1^∞, be turned into a form where L'Hôpital can be used? |
| 09 | [Mistake notes ① — calculation slips](09_mistakes_calc.en.html) | Pro/con debate | Why does L'Hôpital's rule go wrong most often in calculations, and what habit prevents it? |
| 10 | [Mistake notes ② — violated conditions](10_mistakes_conditions.en.html) | 1:1 debate | Even when you've confirmed 0/0 and followed the procedure, why does L'Hôpital sometimes give a wrong conclusion? |
| 11 | [History and AI — from Bernoulli's letter to computers](11_history_ai.en.html) | Presentation + Q&A | Why is this rule named after L'Hôpital? And how do computers and AI handle the "value when approaching"? |
| 12 | [Synthesis — the final quiz and graduation presentation](12_final_review.en.html) | Pop quiz + graduation presentation | When handed an unfamiliar limit problem, what order of thinking lets you apply L'Hôpital correctly without mistakes? |
| Final chapter | [Practice workshop](practice/index.en.html) | Simulator | Run a drone speedometer factory, a compound interest bank, and an AI grading room, and work directly with "the value when approaching"? |

Basic track: 01–07, 09, 11, 12 → practice workshop · Advanced: 08, 10 (the 3-step sections in each chapter are collapsed)

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, glossary, quizzes, and battles (`lab.js`), picture experiments (`widgets.js` ← `assets/src/w1.js, w2.js`), practice workshop (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`)
- `tools/make_covers.py` — pixel-art replacement covers; `tools/check_pages.py` — headless Chrome checks (390 and 1280px, console errors, empty character art, battles)
- `img/source/` — source infographic (supplied by the user); `img/cover/` and `img/og/` — covers and share previews
- `docs/IMG_specs.md` — cover status; `docs/COVER_PROMPTS_lhopital_pixel.md` — image prompts for Genspark (14 covers + 12 explanatory images); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and verification records; `docs/PERSONA_REVIEW.md` — persona review results
- `cover_manifest.json` — link file for the cover and ontology status board

Written by Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · CEO, M-Robo Inc.

---

<a id="en"></a>

# L'Hôpital Class — The lesson that uncovers what 0/0 really is

This is a research-lab explainer series on **L'Hôpital's Rule**, written so that students who find differentiation confusing can still follow. Based on matharium's "L'Hôpital's Rule" infographic and a summary article on L'Hôpital misuse cases, it is split into 12 chapters in this order: limits → 0/0 → slopes and derivatives → tangent approximation → L'Hôpital's Rule → repetition, ∞/∞, and rewriting → two mistake-note volumes → history and AI. Each chapter uses a different class format (1:1 debate, group project, calculation battle, presentation class, role-play, pro/con debate, pop quiz, etc.).

- Teacher: the Doctor · TAs: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, secret X1·X2·X3
- Team 1 "Numerator team": Sia·Haru·X1 / Team 2 "Denominator team": Moa·X2·X3 (because L'Hôpital differentiates numerator and denominator separately)

**View it now:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Automatic switching: on your first visit to a Korean page, if your browser language is a supported one, you are moved to that language edition. If you open a translated URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open directly in that language.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View it now |
|---|---|---|
| 한국어 | `index.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Core question |
|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | How can we find the true value of an expression that looks like 0 ÷ 0? And when does that method fail? |
| 01 | [Limits — getting close and becoming equal](01_limits.en.html) | First lecture + pop quiz | Without plugging in x = 2, can you still tell where the value of the expression is heading as x approaches 2? |
| 02 | [The 0/0 puzzle — an undetermined form](02_zero_over_zero.en.html) | 1:1 debate | Why can't the limit of an expression where both numerator and denominator head to 0 be determined uniquely? |
| 03 | [Rethinking slopes and derivatives](03_slope_derivative.en.html) | Group project | How can we measure the slope at a single point on a curve, when there's only one point? |
| 04 | [Zoom in and it's a straight line — tangents and the ratio of two functions](04_tangent_ratio.en.html) | Presentation class | When two functions both reach 0 at the same point, why does their ratio near that point equal the ratio of their slopes? |
| 05 | [L'Hôpital's Rule — differentiate top and bottom separately](05_lhopital_rule.en.html) | Calculation battle | When is it valid to find the limit of a 0/0 or ∞/∞ expression by differentiating numerator and denominator separately? |
| 06 | [Differentiate once more — repetition and stopping](06_repeat_and_stop.en.html) | Group discussion | What if you apply L'Hôpital and still get 0/0? And when should you stop? |
| 07 | [The infinity race — ∞/∞ and growth speeds](07_infinity_race.en.html) | Calculation battle | When both the numerator and denominator grow endlessly, where does their ratio go? Can L'Hôpital be used here too? |
| 08 | [Rewrite to fit — 0·∞, 1^∞, ∞−∞](08_other_forms.en.html) | Role-play class | How can indeterminate forms that aren't fractions, like 0 × ∞ or 1^∞, be turned into a form where L'Hôpital can be used? |
| 09 | [Mistake notes ① — calculation slips](09_mistakes_calc.en.html) | Pro/con debate | Why does L'Hôpital's rule go wrong most often in calculations, and what habit prevents it? |
| 10 | [Mistake notes ② — violated conditions](10_mistakes_conditions.en.html) | 1:1 debate | Even when you've confirmed 0/0 and followed the procedure, why does L'Hôpital sometimes give a wrong conclusion? |
| 11 | [History and AI — from Bernoulli's letter to computers](11_history_ai.en.html) | Presentation + Q&A | Why is this rule named after L'Hôpital? And how do computers and AI handle the "value when approaching"? |
| 12 | [Synthesis — the final quiz and graduation presentation](12_final_review.en.html) | Pop quiz + graduation presentation | When handed an unfamiliar limit problem, what order of thinking lets you apply L'Hôpital correctly without mistakes? |
| Final chapter | [Practice workshop](practice/index.en.html) | Simulator | Run a drone speedometer factory, a compound interest bank, and an AI grading room, and work directly with "the value when approaching"? |

Basic track: 01–07, 09, 11, 12 → practice workshop · Advanced: 08, 10 (the 3-step sections in each chapter are collapsed)

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, glossary, quizzes, and battles (`lab.js`), picture experiments (`widgets.js` ← `assets/src/w1.js, w2.js`), practice workshop (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`)
- `tools/make_covers.py` — pixel-art replacement covers; `tools/check_pages.py` — headless Chrome checks (390 and 1280px, console errors, empty character art, battles)
- `img/source/` — source infographic (supplied by the user); `img/cover/` and `img/og/` — covers and share previews
- `docs/IMG_specs.md` — cover status; `docs/COVER_PROMPTS_lhopital_pixel.md` — image prompts for Genspark (14 covers + 12 explanatory images); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and verification records; `docs/PERSONA_REVIEW.md` — persona review results
- `cover_manifest.json` — link file for the cover and ontology status board

Written by Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · CEO, M-Robo Inc.

---

<a id="zh"></a>

# 洛必达教室 — 揭开 0/0 真面目的课

这是为了让对微分仍感到困惑的学生也能跟上而制作的**洛必达法则**研究室讲解系列。以 matharium「L'Hôpital's Rule」信息图和洛必达误用案例整理文章为基础，按 极限 → 0/0 → 斜率与导数 → 切线近似 → 洛必达法则 → 重复、∞/∞与变形 → 两本错题本 → 历史与AI 的顺序分为12章。每章采用不同的授课形式（1对1讨论、小组作业、计算对决、展示课、角色扮演、正反方辩论、小测验等）。

- 教授：博士 · 助教：果蝇研究员、算盘宝 · 学员：实习生西娅、实习生茉雅、助手小Haru、未公开 X1·X2·X3
- 第1组「分子组」西娅·小Haru·X1 / 第2组「分母组」茉雅·X2·X3（因为洛必达法则是分别对分子和分母求导的）

**直接查看：** https://adminmrobo.github.io/adminmrobo-lhopital_lab/（开启 GitHub Pages 后即可访问）

## 语言

本系列有韩语原版和6种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文网址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 章 | 标题 | 授课形式 | 核心问题 |
|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | 看起来像 0 ÷ 0 的式子，真正的值该怎么求？而这个方法又在什么时候会出错？ |
| 01 | [极限 — 无限接近与最终相等](01_limits.zh.html) | 开场讲解 + 小测验 | 不把x代入2，只让它不断靠近，能知道式子的值会趋向哪里吗？ |
| 02 | [0/0之谜 — 不确定的形式](02_zero_over_zero.zh.html) | 1对1讨论 | 分子和分母都趋向 0 的式子，为什么极限不能唯一确定？ |
| 03 | [重新理解斜率与导数](03_slope_derivative.zh.html) | 小组作业 | 曲线上“一个点”的斜率，只有一个点，怎么测量？ |
| 04 | [放大即为直线 — 切线与两个函数之比](04_tangent_ratio.zh.html) | 展示课 | 两个函数在同一点同时为0时，它们附近两个值之比为什么会等于“斜率之比”？ |
| 05 | [洛必达法则 — 分子分母分别求导](05_lhopital_rule.zh.html) | 计算对决 | 对于 0/0 或 ∞/∞ 形式的极限,什么时候可以分别对分子和分母求导再求极限? |
| 06 | [再求一次导 — 重复与停止](06_repeat_and_stop.zh.html) | 小组讨论 | 用洛必达求导后仍是0/0，该怎么办？什么时候该停止？ |
| 07 | [无穷大竞赛 — ∞/∞与增长速度](07_infinity_race.zh.html) | 计算对决 | 分子与分母都无限增大时，它们的比会趋向何处？洛必达在这里也能用吗？ |
| 08 | [变形后使用 — 0·∞、1^∞、∞−∞](08_other_forms.zh.html) | 角色扮演课 | 像0 × ∞或1^∞这样不是分数的不定式，怎样变形成能用洛必达的形式？ |
| 09 | [错题本① — 计算失误型](09_mistakes_calc.zh.html) | 正反方辩论 | 洛必达计算出错最常见的原因是什么？用什么习惯可以避免？ |
| 10 | [错题本② — 违反条件型](10_mistakes_conditions.zh.html) | 1对1讨论 | 0/0 也确认了，步骤也遵守了，洛必达为什么还会得出荒谬的结论？ |
| 11 | [历史与AI — 从伯努利的信到计算机](11_history_ai.zh.html) | 展示 + 问答 | 这条法则为什么以洛必达之名流传？而电脑和 AI 又如何处理「逼近时的值」？ |
| 12 | [综合 — 期末小测验与毕业报告](12_final_review.zh.html) | 小测验 + 毕业报告 | 遇到从未见过的极限题时，按怎样的顺序思考，才能正确使用洛必达法则而不出错？ |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | 经营无人机测速工厂、复利银行、AI评分室，亲手处理「趋近时的值」会怎样？ |

基础路线：01~07、09、11、12 → 实战练习场 · 进阶：08、10（每章的3个步骤均已折叠）

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 共用样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图像实验（`widgets.js` ← `assets/src/w1.js, w2.js`）、实战练习场（`practice.js`）、角色图（`sprites.js`）、知识索引·打包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`）
- `tools/make_covers.py` — 像素风替代封面，`tools/check_pages.py` — 无头Chrome检查（390·1280px、控制台错误、空角色图、对决）
- `img/source/` — 原始信息图（用户提供），`img/cover/`·`img/og/` — 封面与分享预览图
- `docs/IMG_specs.md` — 封面现状，`docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark 用图提示词（封面14 + 说明图12），`docs/WORK_NOTES.md` — 事实卡、原始资料修正、验算与验证记录，`docs/PERSONA_REVIEW.md` — 角色检查结果
- `cover_manifest.json` — 连接封面与本体现状看板的文件

撰文 · 安相善（https://adminmrobo.github.io/who_am_i/who_am_i.html）· M-Robo 公司 CEO

---

<a id="ja"></a>

# ロピタル教室 — 0/0の正体を明かす授業

微分がまだ混乱しやすい学生にもついてこられるように作った、**ロピタルの定理**の研究室解説シリーズです。matharium「L'Hôpital's Rule」インフォグラフィックとロピタルの誤用事例のまとめ記事を土台に、極限 → 0/0 → 傾きと微分 → 接線近似 → ロピタルの定理 → 繰り返し・∞/∞・作り替え → 間違いノート2冊 → 歴史とAI の順に12章へ分けました。各章は授業形式（1対1の討論、班ごとの課題、計算バトル、発表授業、ロールプレイ、賛否討論、小テストなど）を変えて進めます。

- 先生: 博士 · 助教: ショウジョウバエ研究員、アバボット · 受講生: インターンのシア、インターンのモア、助手のハル、未公開 X1・X2・X3
- 1班「分子班」シア・ハル・X1 / 2班「分母班」モア・X2・X3（ロピタルは分子と分母を別々に微分するからです）

**すぐ見る:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html （GitHub Pagesを有効にすると開けます）

## 言語

このシリーズは韓国語の原本と、外国語版6つで読めます。

- 選び方: 画面最上部のメニューにある🌐言語選択の箱、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版に移動します。翻訳版のURLから入った場合はそのまま開きます。
- URLの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形式です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 章 | タイトル | 授業形式 | 中心の問い |
|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | 0 ÷ 0のように見える式の本当の値は、どうやって求めるのだろうか？ そして、その方法はいつ間違えるのだろうか？ |
| 01 | [極限 — 近づくことと等しくなること](01_limits.ja.html) | 最初の講義 + 小テスト | xを2に「入れずに」近づけるだけで、式の値がどこへ向かうかわかるだろうか？ |
| 02 | [0/0のなぞ — 決まらない形](02_zero_over_zero.ja.html) | 1対1の討論 | 分子も0、分母も0へ向かう式の極限は、なぜ一つに決まらないのか？ |
| 03 | [傾きと微分を組み直す](03_slope_derivative.ja.html) | 班ごとの課題 | 曲線上の「一点」での傾きは、点が一つしかないのにどうやって測れるのか？ |
| 04 | [拡大すると直線 — 接線と2つの関数の比](04_tangent_ratio.ja.html) | 発表授業 | 二つの関数が同じ点で同時に 0 になるとき、その近くで二つの値の比はなぜ「傾きの比」と同じになるのか？ |
| 05 | [ロピタルの定理 — 上と下を別々に微分する](05_lhopital_rule.ja.html) | 計算バトル | 0/0や∞/∞の式の極限を、分子と分母を別々に微分して求めてよいのはいつだろうか？ |
| 06 | [もう一度微分 — 繰り返しと止めどき](06_repeat_and_stop.ja.html) | 班ごとの討論 | ロピタルで微分したのに、まだ0/0になったらどうする？ そしていつ止めるべきだろうか？ |
| 07 | [無限大の競争 — ∞/∞と伸びる速さ](07_infinity_race.ja.html) | 計算バトル | 分子と分母がともに果てしなく大きくなるとき、その比はどこへ向かうのか？ ロピタルはここでも使えるのか？ |
| 08 | [作り替えて書く — 0·∞, 1^∞, ∞−∞](08_other_forms.ja.html) | ロールプレイ授業 | 0 × ∞ や 1^∞ のように分数ではない不定形は、どうすればロピタルを使える形に変えられるか？ |
| 09 | [間違いノート① — 計算ミス型](09_mistakes_calc.ja.html) | 賛否討論 | ロピタルの計算が間違う最もよくある理由は何で、どんな習慣で防げるだろうか？ |
| 10 | [間違いノート② — 条件違反型](10_mistakes_conditions.ja.html) | 1対1の討論 | 0/0も確認し、手順も守ったのに、ロピタルが間違った結論を出すのはなぜ起きるのか？ |
| 11 | [歴史とAI — ベルヌーイの手紙からコンピュータまで](11_history_ai.ja.html) | 発表 + 質疑応答 | このルールはなぜロピタルの名前で呼ばれるのか? そして、コンピュータと AI は「近づいていく先の値」をどう扱うのか? |
| 12 | [総合 — 期末の小テストと卒業発表](12_final_review.ja.html) | 小テスト + 卒業発表 | 初めて見る極限の問題を受けたとき、どんな順序で考えれば、ロピタルを正しく使え、間違えずに済むでしょうか? |
| 最後の章 | [実践演習場](practice/index.ja.html) | シミュレーター | ドローン速度計工場 · 複利銀行 · AI採点室を運営しながら「近づくときの値」を直接扱うと？ |

基本コース: 01〜07, 09, 11, 12 → 実践演習場 · 応用: 08, 10（各章の3ステップは折りたたんであります）

## 構成

- `index.html`, `NN_*.html`, `practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザの保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1.js, w2.js`）、実践演習場（`practice.js`）、キャラクター画像（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）
- `tools/make_covers.py` — ピクセルアート代替の表紙、`tools/check_pages.py` — ヘッドレスChromeによる点検（390・1280px、コンソールエラー、空のキャラクター画像、対決）
- `img/source/` — 原資料のインフォグラフィック（ユーザー提供）、`img/cover/`・`img/og/` — 表紙と共有プレビュー
- `docs/IMG_specs.md` — 表紙の現状、`docs/COVER_PROMPTS_lhopital_pixel.md` — ジェンスパーク用の画像プロンプト（表紙14 + 説明画像12）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・検証の記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査の結果
- `cover_manifest.json` — 表紙・オントロジー現況ボードの接続ファイル

文 · アン・サンソン (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (株)M-Robo 代表

---

<a id="uz"></a>

# L'Hôpital darsxonasi — 0/0 sirini ochadigan dars

Hosila hali chalkash bo'lgan talabalar ham tushunishi uchun tayyorlangan **L'Hôpital teoremasi** bo'yicha ilmiy-tadqiqot seriyasi. matharium «L'Hôpital's Rule» infografikasi va L'Hôpital qoidasini noto'g'ri qo'llash bo'yicha matn asosida: limit → 0/0 → og'ish va hosila → urinma yaqinlashishi → L'Hôpital teoremasi → takrorlash, ∞/∞ va shaklni o'zgartirish → ikkita xatolar daftari → tarix va AI tartibida 12 bobga bo'lingan. Har bobda boshqacha dars shakli (1:1 munozara, guruh topshirig'i, hisoblash bellashuvi, taqdimot darsi, rolli o'yin, ha/yo'q munozarasi, viktorina va boshqalar) ishlatilgan.

- Doktor: Doktor · Yordamchilar: Meva pashshasi tadqiqotchisi, AbaBot · Talabalar: stajyor Sia, stajyor Moa, yordamchi Haru, nomalum X1·X2·X3
- 1-guruh «surat guruhi»: Sia·Haru·X1 / 2-guruh «maxraj guruhi»: Moa·X2·X3 (L'Hôpital surat va maxrajni alohida differensiallaydi)

**Bevosita ko'rish:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriyani koreys tilidagi asl nusxada va 6 ta tarjimada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys tilidagi sahifaga birinchi marta kirsangiz va brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi sahifaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shilsa, o'sha tilda darhol ochiladi.
- Tarjima fayllari `nom.til_kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita ko'rish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Asosiy savol |
|---|---|---|---|
| 00 | [Oriyentatsiya](index.uz.html) | Oriyentatsiya | 0 ÷ 0 ko'rinishidagi ifodaning haqiqiy qiymatini qanday topamiz? Va bu usul qachon xato beradi? |
| 01 | [Limit — yaqinlashish va tenglashish](01_limits.uz.html) | Birinchi ma'ruza + test | x ni 2 ga «qo'ymasdan» yaqinlashtirsangiz ham, ifodaning qiymati qayerga intilishini bilish mumkinmi? |
| 02 | [0/0 topishmog'i — aniqlanmagan ko'rinish](02_zero_over_zero.uz.html) | 1:1 munozara | Surat ham, maxraj ham 0 ga intilsa, ifodaning limiti nega yagona bo'lib chiqmaydi? |
| 03 | [Og'ish va hosilani qayta tushunish](03_slope_derivative.uz.html) | Guruh topshirig'i | Egri chiziqdagi «bitta nuqta»da og'ishni, nuqta yagona bo'lsa, qanday o'lchash mumkin? |
| 04 | [Kattalashtirsang — to'g'ri chiziq: urinma va ikki funksiya nisbati](04_tangent_ratio.uz.html) | Taqdimot darsi | Ikki funksiya bir nuqtada bir vaqtda 0 bo'lganda, o'sha yaqinda ularning qiymatlari nisbati nega «og'ishlar nisbati»ga teng bo'ladi? |
| 05 | [L'Hôpital teoremasi — surat va maxrajni alohida differensiallash](05_lhopital_rule.uz.html) | Hisoblash bellashuvi | 0/0 yoki ∞/∞ ko'rinishdagi limitni surat va maxrajni alohida differensiallab hisoblash qachon mumkin? |
| 06 | [Yana bir marta differensiallash — takrorlash va to'xtash](06_repeat_and_stop.uz.html) | Guruh munozarasi | L'Hôpital bilan differensiallagandan keyin ham yana 0/0 chiqsa nima qilamiz? Qachon to'xtash kerak? |
| 07 | [Cheksizlik poygasi — ∞/∞ va o'sish tezligi](07_infinity_race.uz.html) | Hisoblash bellashuvi | Surat va maxraj ikkalasi cheksiz ortganda, ularning nisbati qayerga boradi? Bu yerda ham L'Hôpital ishlaydimi? |
| 08 | [Shaklini o'zgartirib yozish — 0·∞, 1^∞, ∞−∞](08_other_forms.uz.html) | Rolli o'yin darsi | 0 × ∞ yoki 1^∞ kabi kasr bo'lmagan aniqlanmagan ko'rinishlarni L'Hôpital qo'llanadigan shaklga qanday keltirish mumkin? |
| 09 | [Xatolar daftari ① — hisoblash xatolari](09_mistakes_calc.uz.html) | Ha/yo'q munozarasi | L'Hôpital hisobida eng ko'p uchraydigan xato sabablari qanday va ularni qanday odat bilan oldini olish mumkin? |
| 10 | [Xatolar daftari ② — shartlar buzilishi](10_mistakes_conditions.uz.html) | 1:1 munozara | 0/0 ekanini tekshirib, qadamlarni ham to'g'ri bajarsangiz ham, L'Hôpital nega noto'g'ri natija berishi mumkin? |
| 11 | [Tarix va AI — Bernulli xatidan kompyuterigacha](11_history_ai.uz.html) | Taqdimot + savol-javob | Bu qoida nega L'Hôpital nomi bilan ataladi? Kompyuter va AI «yaqinlashgandagi qiymat»ni qanday hal qiladi? |
| 12 | [Yakun — yakuniy test va bitiruv taqdimoti](12_final_review.uz.html) | Test + bitiruv taqdimoti | Ilgari ko'rilmagan limit masalasi berilganda, L'Hôpital'ni to'g'ri va xatosiz qo'llash uchun qanday tartibda fikrlash kerak? |
| Oxirgi bob | [Amaliy mashg'ulot xonasi](practice/index.uz.html) | Simulyator | Dron tezlik o'lchagich zavodi, murakkab foiz banki va AI baholash xonasini boshqarib, «yaqinlashgandagi qiymat»ni bevosita hal qilsak? |

Asosiy kurs: 01–07, 09, 11, 12 → amaliy mashg'ulot xonasi · Chuqur kurs: 08, 10 (har bobdagi 3-bosqich yig'ilgan holda)

## Tuzilma

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan yuklanadi, brauzer xotirasidan foydalanilmaydi)
- `assets/` — umumiy uslub (`lab.css`), personajlar, atamalar, viktorina va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1.js, w2.js`), amaliy mashg'ulot xonasi (`practice.js`), personaj rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar mazmuni ma'lumotlari, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`)
- `tools/make_covers.py` — piksel-art muqova zaxirasi, `tools/check_pages.py` — headless Chrome tekshiruvi (390·1280px, konsol xatolari, bo'sh personaj rasmlari, bellashuv)
- `img/source/` — asl infografika (foydalanuvchi taqdim etgan), `img/cover/`·`img/og/` — muqovalar va ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqovalar holati, `docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark uchun rasm so'rovlari (muqova 14 + tushuntirish rasmi 12), `docs/WORK_NOTES.md` — faktlar kartasi, asl manbani tuzatish, tekshiruv va sinov yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi natijalari
- `cover_manifest.json` — muqovalar va onto-holat jadvali uchun bog'lovchi fayl

Muallif · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · M-Robo kompaniyasi rahbari

---

<a id="ru"></a>

# Кабинет Лопиталя — урок о сущности 0/0

Серия исследовательских разборов **правила Лопиталя**, рассчитанная даже на тех, кому производная пока непонятна. Основана на инфографике matharium «L'Hôpital's Rule» и статье о типичных ошибках применения правила Лопиталя. Разделена на 12 глав: пределы → 0/0 → наклон и производная → касательная и приближение → правило Лопиталя → повторение, ∞/∞ и преобразования → два разбора ошибок → история и ИИ. В каждой главе свой формат занятий (дискуссия 1 на 1, групповое задание, битва вычислений, доклад, ролевая игра, дебаты, квиз и др.).

- Доктор — учитель · Исследователь-дрозофила, АбаБот — ассистенты · Студенты: стажёры Сия и Моа, ассистент Хару, неизвестные X1·X2·X3
- 1 группа «числительная»: Сия, Хару, X1 / 2 группа «знаменательная»: Моа, X2, X3 (правило Лопиталя дифференцирует числитель и знаменатель отдельно)

**Открыть сразу:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Эта серия доступна на корейском языке (оригинал) и на шести иностранных языках.

- Как выбрать: в верхнем меню выберите окно 🌐 «Язык» или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, страница откроется сразу.
- Чтобы сразу открыть страницу на нужном языке, добавьте в конец адреса что-то вроде `?lang=en`.
- Файлы переводов имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятий | Ключевой вопрос |
|---|---|---|---|
| 00 | [Вводное занятие](index.ru.html) | Вводное занятие | Как найти истинное значение выражения, похожего на 0 ÷ 0? И когда этот способ даёт сбой? |
| 01 | [Пределы — приближение и совпадение](01_limits.ru.html) | Вводная лекция + короткий тест | Можно ли понять, к чему стремится значение выражения, если не подставлять x = 2, а только приближаться? |
| 02 | [Загадка 0/0 — неопределённый вид](02_zero_over_zero.ru.html) | Дискуссия 1 на 1 | Почему предел выражения, у которого и числитель, и знаменатель стремятся к нулю, не определяется однозначно? |
| 03 | [Наклон и производная заново](03_slope_derivative.ru.html) | Групповое задание | Как измерить наклон в «одной точке» кривой, если точка всего одна? |
| 04 | [Увеличиваем — прямая: касательная и отношение двух функций](04_tangent_ratio.ru.html) | Доклад | Если две функции одновременно обращаются в 0 в одной точке, почему отношение двух значений рядом с ней совпадает с «отношением наклонов»? |
| 05 | [Правило Лопиталя — дифференцируем числитель и знаменатель отдельно](05_lhopital_rule.ru.html) | Битва вычислений | Когда можно найти предел выражения вида 0/0 или ∞/∞, дифференцируя числитель и знаменатель по отдельности? |
| 06 | [Ещё одна производная — повторение и остановка](06_repeat_and_stop.ru.html) | Групповое обсуждение | Что делать, если после дифференцирования по Лопиталю снова получилось 0/0? И когда остановиться? |
| 07 | [Гонка бесконечностей — ∞/∞ и скорости роста](07_infinity_race.ru.html) | Битва вычислений | Что происходит, когда числитель и знаменатель оба бесконечно растут? Куда стремится отношение? Работает ли здесь Лопиталь? |
| 08 | [Преобразование к нужному виду — 0·∞, 1^∞, ∞−∞](08_other_forms.ru.html) | Ролевая игра | Как превратить неопределённости вроде 0 × ∞ или 1^∞, которые не являются дробями, в вид, где можно применить правило Лопиталя? |
| 09 | [Разбор ошибок ① — вычислительные ошибки](09_mistakes_calc.ru.html) | Дебаты «за и против» | Какая самая частая причина ошибок в вычислениях при применении правила Лопиталя и какой привычкой их можно избежать? |
| 10 | [Разбор ошибок ② — нарушение условий](10_mistakes_conditions.ru.html) | Дискуссия 1 на 1 | Даже если проверили 0/0 и соблюли процедуру, почему правило Лопиталя иногда выдаёт неверный результат? |
| 11 | [История и ИИ — от письма Бернулли до компьютеров](11_history_ai.ru.html) | Доклад + вопросы | Почему правило называется именем Лопиталя? И как компьютер и ИИ работают со значением «при приближении»? |
| 12 | [Итоги — финальный квиз и защита проекта](12_final_review.ru.html) | Квиз + защита проекта | Получив незнакомую задачу на предел, в каком порядке стоит рассуждать, чтобы правильно применить правило Лопиталя и не ошибиться? |
| Последняя глава | [Практический полигон](practice/index.ru.html) | Симулятор | Что будет, если управлять заводом измерения скорости дронов, банком сложных процентов и центром проверки ИИ, работая со значением «при приближении» на практике? |

Базовый курс: 01–07, 09, 11, 12 → практический полигон · Углублённый: 08, 10 (три шага в каждой главе свёрнуты)

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешние запросы только для шрифтов, хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, квизы и битвы (`lab.js`), рисунки-опыты (`widgets.js` ← `assets/src/w1.js, w2.js`), практический полигон (`practice.js`), рисунки персонажей (`sprites.js`), индекс знаний и пакет (`js/kgx.js`)
- `content/` — данные контента по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`)
- `tools/make_covers.py` — пиксель-арт обложки-заменители, `tools/check_pages.py` — проверка в headless Chrome (390·1280 px, ошибки консоли, пустые рисунки персонажей, битвы)
- `img/source/` — исходные инфографики (предоставлены пользователем), `img/cover/`·`img/og/` — обложки и превью для публикации
- `docs/IMG_specs.md` — статус обложек, `docs/COVER_PROMPTS_lhopital_pixel.md` — промпты для рисунков (14 обложек + 12 иллюстраций), `docs/WORK_NOTES.md` — карточки фактов, исправления исходного материала, проверки расчётов и журнал верификации, `docs/PERSONA_REVIEW.md` — результаты проверки персонажей
- `cover_manifest.json` — файл связи для статуса обложек и онтологии

Автор · Ан Сансун (https://adminmrobo.github.io/who_am_i/who_am_i.html) · генеральный директор M-Robo

---

<a id="vi"></a>

# Lớp L'Hôpital — Bài giảng làm rõ bản chất của 0/0

Đây là loạt bài giải thích trong phòng nghiên cứu về **định lý L'Hôpital**, được viết để cả những học viên còn chưa rõ về đạo hàm vẫn có thể theo kịp. Dựa trên infographic «L'Hôpital's Rule» của matharium và bài tổng hợp các ví dụ dùng sai quy tắc L'Hôpital, nội dung được chia thành 12 chương theo thứ tự: giới hạn → 0/0 → độ dốc và đạo hàm → xấp xỉ tiếp tuyến → định lý L'Hôpital → lặp, ∞/∞ và biến đổi → hai sổ lỗi → lịch sử và AI. Mỗi chương dùng một hình thức lớp học khác nhau (tranh luận 1:1, bài tập nhóm, đấu tính toán, thuyết trình, nhập vai, tranh luận đúng sai, kiểm tra ngắn, v.v.).

- Giảng viên: Tiến sĩ · Trợ giảng: Nhà nghiên cứu Ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, Bí mật X1·X2·X3
- Nhóm 1 «nhóm tử số» Sia·Haru·X1 / Nhóm 2 «nhóm mẫu số» Moa·X2·X3 (vì L'Hôpital lấy đạo hàm riêng tử và mẫu)

**Xem ngay:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html (mở khi bật GitHub Pages)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là một ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản dịch tương ứng. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp học | Câu hỏi cốt lõi |
|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | Làm sao tìm được giá trị thật của biểu thức trông như 0 ÷ 0? Và phương pháp đó khi nào thì sai? |
| 01 | [Giới hạn — tiến lại gần và tiến tới cùng một giá trị](01_limits.vi.html) | Bài giảng mở đầu + kiểm tra ngắn | Không cần thay x = 2 vào, chỉ cần tiến dần tới 2, liệu có biết giá trị của biểu thức sẽ đi về đâu không? |
| 02 | [Bài toán 0/0 — dạng không xác định](02_zero_over_zero.vi.html) | Tranh luận 1:1 | Vì sao giới hạn của biểu thức mà cả tử lẫn mẫu đều tiến về 0 không được xác định duy nhất? |
| 03 | [Nhìn lại độ dốc và đạo hàm](03_slope_derivative.vi.html) | Bài tập nhóm | Độ dốc tại «một điểm» trên đường cong — nếu chỉ có một điểm thì đo bằng cách nào? |
| 04 | [Phóng to thì thành đường thẳng — tiếp tuyến và tỉ số hai hàm số](04_tangent_ratio.vi.html) | Buổi thuyết trình | Khi hai hàm cùng bằng 0 tại một điểm, vì sao tỉ lệ giá trị gần đó lại bằng “tỉ lệ độ dốc”? |
| 05 | [Định lý L'Hôpital — lấy đạo hàm riêng tử và mẫu](05_lhopital_rule.vi.html) | Đấu tính toán | Khi nào thì có thể tính giới hạn của biểu thức dạng 0/0 hoặc ∞/∞ bằng cách đạo hàm riêng tử và mẫu? |
| 06 | [Lấy đạo hàm thêm lần nữa — lặp và dừng](06_repeat_and_stop.vi.html) | Tranh luận nhóm | Đã đạo hàm theo L'Hôpital mà vẫn 0/0 thì làm sao? Và khi nào thì nên dừng? |
| 07 | [Cuộc đua vô cực — ∞/∞ và tốc độ tăng trưởng](07_infinity_race.vi.html) | Đấu tính toán | Khi cả tử và mẫu đều tăng vô hạn, tỉ số của chúng sẽ đi về đâu? L'Hôpital có dùng được ở đây không? |
| 08 | [Biến đổi để dùng — 0·∞, 1^∞, ∞−∞](08_other_forms.vi.html) | Lớp nhập vai | Những dạng vô định không phải phân số như 0 × ∞ hay 1^∞ sẽ được biến đổi thế nào để áp dụng được L'Hôpital? |
| 09 | [Sổ lỗi ① — lỗi tính toán](09_mistakes_calc.vi.html) | Tranh luận đúng sai | Nguyên nhân phổ biến nhất khiến phép tính L'Hôpital sai là gì, và có thể phòng tránh bằng thói quen nào? |
| 10 | [Sổ lỗi ② — vi phạm điều kiện](10_mistakes_conditions.vi.html) | Tranh luận 1:1 | Dù đã kiểm tra 0/0 và làm đúng quy trình, vì sao L'Hôpital vẫn có thể cho kết luận sai? |
| 11 | [Lịch sử và AI — từ lá thư của Bernoulli đến máy tính](11_history_ai.vi.html) | Thuyết trình + hỏi đáp | Vì sao quy tắc này mang tên L'Hôpital? Và máy tính với AI xử lý "giá trị khi tiến gần" như thế nào? |
| 12 | [Tổng hợp — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](12_final_review.vi.html) | Kiểm tra ngắn + thuyết trình tốt nghiệp | Khi gặp một bài toán giới hạn lạ, nên suy nghĩ theo thứ tự nào để dùng L'Hôpital đúng và không sai? |
| Chương cuối | [Phòng luyện tập thực hành](practice/index.vi.html) | Mô phỏng | Nếu vận hành xưởng đo tốc độ drone, ngân hàng lãi kép và phòng chấm điểm AI để trực tiếp xử lý «giá trị khi tiến gần» thì sao? |

Lộ trình cơ bản: 01~07, 09, 11, 12 → phòng luyện tập thực hành · Nâng cao: 08, 10 (3 bước trong mỗi chương được gấp lại)

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đấu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1.js, w2.js`), phòng luyện tập (`practice.js`), tranh nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script lắp ráp (`python3 tools/build.py`)
- `tools/make_covers.py` — ảnh bìa pixel art thay thế, `tools/check_pages.py` — kiểm tra bằng Chrome không giao diện (390·1280px, lỗi console, tranh nhân vật trống, đấu)
- `img/source/` — infographic gốc (do người dùng cung cấp), `img/cover/`·`img/og/` — ảnh bìa và ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — hiện trạng ảnh bìa, `docs/COVER_PROMPTS_lhopital_pixel.md` — prompt vẽ cho Genspark (14 ảnh bìa + 12 hình minh họa), `docs/WORK_NOTES.md` — thẻ sự kiện·sửa tài liệu gốc·kiểm tra lại·ghi chép xác minh, `docs/PERSONA_REVIEW.md` — kết quả kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết cho bảng theo dõi ảnh bìa và ontology

Biên soạn · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · Giám đốc điều hành M-Robo

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 洛必达教室 — 揭开 0/0 真面目的课

这是为了让对微分仍感到困惑的学生也能跟上而制作的**洛必达法则**研究室讲解系列。以 matharium「L'Hôpital's Rule」信息图和洛必达误用案例整理文章为基础，按 极限 → 0/0 → 斜率与导数 → 切线近似 → 洛必达法则 → 重复、∞/∞与变形 → 两本错题本 → 历史与AI 的顺序分为12章。每章采用不同的授课形式（1对1讨论、小组作业、计算对决、展示课、角色扮演、正反方辩论、小测验等）。

- 教授：博士 · 助教：果蝇研究员、算盘宝 · 学员：实习生西娅、实习生茉雅、助手小Haru、未公开 X1·X2·X3
- 第1组「分子组」西娅·小Haru·X1 / 第2组「分母组」茉雅·X2·X3（因为洛必达法则是分别对分子和分母求导的）

**直接查看：** https://adminmrobo.github.io/adminmrobo-lhopital_lab/（开启 GitHub Pages 后即可访问）

## 语言

本系列有韩语原版和6种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文网址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 章 | 标题 | 授课形式 | 核心问题 |
|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | 看起来像 0 ÷ 0 的式子，真正的值该怎么求？而这个方法又在什么时候会出错？ |
| 01 | [极限 — 无限接近与最终相等](01_limits.zh.html) | 开场讲解 + 小测验 | 不把x代入2，只让它不断靠近，能知道式子的值会趋向哪里吗？ |
| 02 | [0/0之谜 — 不确定的形式](02_zero_over_zero.zh.html) | 1对1讨论 | 分子和分母都趋向 0 的式子，为什么极限不能唯一确定？ |
| 03 | [重新理解斜率与导数](03_slope_derivative.zh.html) | 小组作业 | 曲线上“一个点”的斜率，只有一个点，怎么测量？ |
| 04 | [放大即为直线 — 切线与两个函数之比](04_tangent_ratio.zh.html) | 展示课 | 两个函数在同一点同时为0时，它们附近两个值之比为什么会等于“斜率之比”？ |
| 05 | [洛必达法则 — 分子分母分别求导](05_lhopital_rule.zh.html) | 计算对决 | 对于 0/0 或 ∞/∞ 形式的极限,什么时候可以分别对分子和分母求导再求极限? |
| 06 | [再求一次导 — 重复与停止](06_repeat_and_stop.zh.html) | 小组讨论 | 用洛必达求导后仍是0/0，该怎么办？什么时候该停止？ |
| 07 | [无穷大竞赛 — ∞/∞与增长速度](07_infinity_race.zh.html) | 计算对决 | 分子与分母都无限增大时，它们的比会趋向何处？洛必达在这里也能用吗？ |
| 08 | [变形后使用 — 0·∞、1^∞、∞−∞](08_other_forms.zh.html) | 角色扮演课 | 像0 × ∞或1^∞这样不是分数的不定式，怎样变形成能用洛必达的形式？ |
| 09 | [错题本① — 计算失误型](09_mistakes_calc.zh.html) | 正反方辩论 | 洛必达计算出错最常见的原因是什么？用什么习惯可以避免？ |
| 10 | [错题本② — 违反条件型](10_mistakes_conditions.zh.html) | 1对1讨论 | 0/0 也确认了，步骤也遵守了，洛必达为什么还会得出荒谬的结论？ |
| 11 | [历史与AI — 从伯努利的信到计算机](11_history_ai.zh.html) | 展示 + 问答 | 这条法则为什么以洛必达之名流传？而电脑和 AI 又如何处理「逼近时的值」？ |
| 12 | [综合 — 期末小测验与毕业报告](12_final_review.zh.html) | 小测验 + 毕业报告 | 遇到从未见过的极限题时，按怎样的顺序思考，才能正确使用洛必达法则而不出错？ |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | 经营无人机测速工厂、复利银行、AI评分室，亲手处理「趋近时的值」会怎样？ |

基础路线：01~07、09、11、12 → 实战练习场 · 进阶：08、10（每章的3个步骤均已折叠）

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 共用样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图像实验（`widgets.js` ← `assets/src/w1.js, w2.js`）、实战练习场（`practice.js`）、角色图（`sprites.js`）、知识索引·打包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`）
- `tools/make_covers.py` — 像素风替代封面，`tools/check_pages.py` — 无头Chrome检查（390·1280px、控制台错误、空角色图、对决）
- `img/source/` — 原始信息图（用户提供），`img/cover/`·`img/og/` — 封面与分享预览图
- `docs/IMG_specs.md` — 封面现状，`docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark 用图提示词（封面14 + 说明图12），`docs/WORK_NOTES.md` — 事实卡、原始资料修正、验算与验证记录，`docs/PERSONA_REVIEW.md` — 角色检查结果
- `cover_manifest.json` — 连接封面与本体现状看板的文件

撰文 · 安相善（https://adminmrobo.github.io/who_am_i/who_am_i.html）· M-Robo 公司 CEO

---

<a id="en"></a>

# L'Hôpital Class — The lesson that uncovers what 0/0 really is

This is a research-lab explainer series on **L'Hôpital's Rule**, written so that students who find differentiation confusing can still follow. Based on matharium's "L'Hôpital's Rule" infographic and a summary article on L'Hôpital misuse cases, it is split into 12 chapters in this order: limits → 0/0 → slopes and derivatives → tangent approximation → L'Hôpital's Rule → repetition, ∞/∞, and rewriting → two mistake-note volumes → history and AI. Each chapter uses a different class format (1:1 debate, group project, calculation battle, presentation class, role-play, pro/con debate, pop quiz, etc.).

- Teacher: the Doctor · TAs: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, secret X1·X2·X3
- Team 1 "Numerator team": Sia·Haru·X1 / Team 2 "Denominator team": Moa·X2·X3 (because L'Hôpital differentiates numerator and denominator separately)

**View it now:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Automatic switching: on your first visit to a Korean page, if your browser language is a supported one, you are moved to that language edition. If you open a translated URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open directly in that language.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View it now |
|---|---|---|
| 한국어 | `index.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Core question |
|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | How can we find the true value of an expression that looks like 0 ÷ 0? And when does that method fail? |
| 01 | [Limits — getting close and becoming equal](01_limits.en.html) | First lecture + pop quiz | Without plugging in x = 2, can you still tell where the value of the expression is heading as x approaches 2? |
| 02 | [The 0/0 puzzle — an undetermined form](02_zero_over_zero.en.html) | 1:1 debate | Why can't the limit of an expression where both numerator and denominator head to 0 be determined uniquely? |
| 03 | [Rethinking slopes and derivatives](03_slope_derivative.en.html) | Group project | How can we measure the slope at a single point on a curve, when there's only one point? |
| 04 | [Zoom in and it's a straight line — tangents and the ratio of two functions](04_tangent_ratio.en.html) | Presentation class | When two functions both reach 0 at the same point, why does their ratio near that point equal the ratio of their slopes? |
| 05 | [L'Hôpital's Rule — differentiate top and bottom separately](05_lhopital_rule.en.html) | Calculation battle | When is it valid to find the limit of a 0/0 or ∞/∞ expression by differentiating numerator and denominator separately? |
| 06 | [Differentiate once more — repetition and stopping](06_repeat_and_stop.en.html) | Group discussion | What if you apply L'Hôpital and still get 0/0? And when should you stop? |
| 07 | [The infinity race — ∞/∞ and growth speeds](07_infinity_race.en.html) | Calculation battle | When both the numerator and denominator grow endlessly, where does their ratio go? Can L'Hôpital be used here too? |
| 08 | [Rewrite to fit — 0·∞, 1^∞, ∞−∞](08_other_forms.en.html) | Role-play class | How can indeterminate forms that aren't fractions, like 0 × ∞ or 1^∞, be turned into a form where L'Hôpital can be used? |
| 09 | [Mistake notes ① — calculation slips](09_mistakes_calc.en.html) | Pro/con debate | Why does L'Hôpital's rule go wrong most often in calculations, and what habit prevents it? |
| 10 | [Mistake notes ② — violated conditions](10_mistakes_conditions.en.html) | 1:1 debate | Even when you've confirmed 0/0 and followed the procedure, why does L'Hôpital sometimes give a wrong conclusion? |
| 11 | [History and AI — from Bernoulli's letter to computers](11_history_ai.en.html) | Presentation + Q&A | Why is this rule named after L'Hôpital? And how do computers and AI handle the "value when approaching"? |
| 12 | [Synthesis — the final quiz and graduation presentation](12_final_review.en.html) | Pop quiz + graduation presentation | When handed an unfamiliar limit problem, what order of thinking lets you apply L'Hôpital correctly without mistakes? |
| Final chapter | [Practice workshop](practice/index.en.html) | Simulator | Run a drone speedometer factory, a compound interest bank, and an AI grading room, and work directly with "the value when approaching"? |

Basic track: 01–07, 09, 11, 12 → practice workshop · Advanced: 08, 10 (the 3-step sections in each chapter are collapsed)

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, glossary, quizzes, and battles (`lab.js`), picture experiments (`widgets.js` ← `assets/src/w1.js, w2.js`), practice workshop (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`)
- `tools/make_covers.py` — pixel-art replacement covers; `tools/check_pages.py` — headless Chrome checks (390 and 1280px, console errors, empty character art, battles)
- `img/source/` — source infographic (supplied by the user); `img/cover/` and `img/og/` — covers and share previews
- `docs/IMG_specs.md` — cover status; `docs/COVER_PROMPTS_lhopital_pixel.md` — image prompts for Genspark (14 covers + 12 explanatory images); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and verification records; `docs/PERSONA_REVIEW.md` — persona review results
- `cover_manifest.json` — link file for the cover and ontology status board

Written by Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · CEO, M-Robo Inc.

---

<a id="zh"></a>

# 洛必达教室 — 揭开 0/0 真面目的课

这是为了让对微分仍感到困惑的学生也能跟上而制作的**洛必达法则**研究室讲解系列。以 matharium「L'Hôpital's Rule」信息图和洛必达误用案例整理文章为基础，按 极限 → 0/0 → 斜率与导数 → 切线近似 → 洛必达法则 → 重复、∞/∞与变形 → 两本错题本 → 历史与AI 的顺序分为12章。每章采用不同的授课形式（1对1讨论、小组作业、计算对决、展示课、角色扮演、正反方辩论、小测验等）。

- 教授：博士 · 助教：果蝇研究员、算盘宝 · 学员：实习生西娅、实习生茉雅、助手小Haru、未公开 X1·X2·X3
- 第1组「分子组」西娅·小Haru·X1 / 第2组「分母组」茉雅·X2·X3（因为洛必达法则是分别对分子和分母求导的）

**直接查看：** https://adminmrobo.github.io/adminmrobo-lhopital_lab/（开启 GitHub Pages 后即可访问）

## 语言

本系列有韩语原版和6种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文网址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 章 | 标题 | 授课形式 | 核心问题 |
|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | 看起来像 0 ÷ 0 的式子，真正的值该怎么求？而这个方法又在什么时候会出错？ |
| 01 | [极限 — 无限接近与最终相等](01_limits.zh.html) | 开场讲解 + 小测验 | 不把x代入2，只让它不断靠近，能知道式子的值会趋向哪里吗？ |
| 02 | [0/0之谜 — 不确定的形式](02_zero_over_zero.zh.html) | 1对1讨论 | 分子和分母都趋向 0 的式子，为什么极限不能唯一确定？ |
| 03 | [重新理解斜率与导数](03_slope_derivative.zh.html) | 小组作业 | 曲线上“一个点”的斜率，只有一个点，怎么测量？ |
| 04 | [放大即为直线 — 切线与两个函数之比](04_tangent_ratio.zh.html) | 展示课 | 两个函数在同一点同时为0时，它们附近两个值之比为什么会等于“斜率之比”？ |
| 05 | [洛必达法则 — 分子分母分别求导](05_lhopital_rule.zh.html) | 计算对决 | 对于 0/0 或 ∞/∞ 形式的极限,什么时候可以分别对分子和分母求导再求极限? |
| 06 | [再求一次导 — 重复与停止](06_repeat_and_stop.zh.html) | 小组讨论 | 用洛必达求导后仍是0/0，该怎么办？什么时候该停止？ |
| 07 | [无穷大竞赛 — ∞/∞与增长速度](07_infinity_race.zh.html) | 计算对决 | 分子与分母都无限增大时，它们的比会趋向何处？洛必达在这里也能用吗？ |
| 08 | [变形后使用 — 0·∞、1^∞、∞−∞](08_other_forms.zh.html) | 角色扮演课 | 像0 × ∞或1^∞这样不是分数的不定式，怎样变形成能用洛必达的形式？ |
| 09 | [错题本① — 计算失误型](09_mistakes_calc.zh.html) | 正反方辩论 | 洛必达计算出错最常见的原因是什么？用什么习惯可以避免？ |
| 10 | [错题本② — 违反条件型](10_mistakes_conditions.zh.html) | 1对1讨论 | 0/0 也确认了，步骤也遵守了，洛必达为什么还会得出荒谬的结论？ |
| 11 | [历史与AI — 从伯努利的信到计算机](11_history_ai.zh.html) | 展示 + 问答 | 这条法则为什么以洛必达之名流传？而电脑和 AI 又如何处理「逼近时的值」？ |
| 12 | [综合 — 期末小测验与毕业报告](12_final_review.zh.html) | 小测验 + 毕业报告 | 遇到从未见过的极限题时，按怎样的顺序思考，才能正确使用洛必达法则而不出错？ |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | 经营无人机测速工厂、复利银行、AI评分室，亲手处理「趋近时的值」会怎样？ |

基础路线：01~07、09、11、12 → 实战练习场 · 进阶：08、10（每章的3个步骤均已折叠）

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 共用样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图像实验（`widgets.js` ← `assets/src/w1.js, w2.js`）、实战练习场（`practice.js`）、角色图（`sprites.js`）、知识索引·打包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`）
- `tools/make_covers.py` — 像素风替代封面，`tools/check_pages.py` — 无头Chrome检查（390·1280px、控制台错误、空角色图、对决）
- `img/source/` — 原始信息图（用户提供），`img/cover/`·`img/og/` — 封面与分享预览图
- `docs/IMG_specs.md` — 封面现状，`docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark 用图提示词（封面14 + 说明图12），`docs/WORK_NOTES.md` — 事实卡、原始资料修正、验算与验证记录，`docs/PERSONA_REVIEW.md` — 角色检查结果
- `cover_manifest.json` — 连接封面与本体现状看板的文件

撰文 · 安相善（https://adminmrobo.github.io/who_am_i/who_am_i.html）· M-Robo 公司 CEO

---

<a id="ja"></a>

# ロピタル教室 — 0/0の正体を明かす授業

微分がまだ混乱しやすい学生にもついてこられるように作った、**ロピタルの定理**の研究室解説シリーズです。matharium「L'Hôpital's Rule」インフォグラフィックとロピタルの誤用事例のまとめ記事を土台に、極限 → 0/0 → 傾きと微分 → 接線近似 → ロピタルの定理 → 繰り返し・∞/∞・作り替え → 間違いノート2冊 → 歴史とAI の順に12章へ分けました。各章は授業形式（1対1の討論、班ごとの課題、計算バトル、発表授業、ロールプレイ、賛否討論、小テストなど）を変えて進めます。

- 先生: 博士 · 助教: ショウジョウバエ研究員、アバボット · 受講生: インターンのシア、インターンのモア、助手のハル、未公開 X1・X2・X3
- 1班「分子班」シア・ハル・X1 / 2班「分母班」モア・X2・X3（ロピタルは分子と分母を別々に微分するからです）

**すぐ見る:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html （GitHub Pagesを有効にすると開けます）

## 言語

このシリーズは韓国語の原本と、外国語版6つで読めます。

- 選び方: 画面最上部のメニューにある🌐言語選択の箱、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版に移動します。翻訳版のURLから入った場合はそのまま開きます。
- URLの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形式です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 章 | タイトル | 授業形式 | 中心の問い |
|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | 0 ÷ 0のように見える式の本当の値は、どうやって求めるのだろうか？ そして、その方法はいつ間違えるのだろうか？ |
| 01 | [極限 — 近づくことと等しくなること](01_limits.ja.html) | 最初の講義 + 小テスト | xを2に「入れずに」近づけるだけで、式の値がどこへ向かうかわかるだろうか？ |
| 02 | [0/0のなぞ — 決まらない形](02_zero_over_zero.ja.html) | 1対1の討論 | 分子も0、分母も0へ向かう式の極限は、なぜ一つに決まらないのか？ |
| 03 | [傾きと微分を組み直す](03_slope_derivative.ja.html) | 班ごとの課題 | 曲線上の「一点」での傾きは、点が一つしかないのにどうやって測れるのか？ |
| 04 | [拡大すると直線 — 接線と2つの関数の比](04_tangent_ratio.ja.html) | 発表授業 | 二つの関数が同じ点で同時に 0 になるとき、その近くで二つの値の比はなぜ「傾きの比」と同じになるのか？ |
| 05 | [ロピタルの定理 — 上と下を別々に微分する](05_lhopital_rule.ja.html) | 計算バトル | 0/0や∞/∞の式の極限を、分子と分母を別々に微分して求めてよいのはいつだろうか？ |
| 06 | [もう一度微分 — 繰り返しと止めどき](06_repeat_and_stop.ja.html) | 班ごとの討論 | ロピタルで微分したのに、まだ0/0になったらどうする？ そしていつ止めるべきだろうか？ |
| 07 | [無限大の競争 — ∞/∞と伸びる速さ](07_infinity_race.ja.html) | 計算バトル | 分子と分母がともに果てしなく大きくなるとき、その比はどこへ向かうのか？ ロピタルはここでも使えるのか？ |
| 08 | [作り替えて書く — 0·∞, 1^∞, ∞−∞](08_other_forms.ja.html) | ロールプレイ授業 | 0 × ∞ や 1^∞ のように分数ではない不定形は、どうすればロピタルを使える形に変えられるか？ |
| 09 | [間違いノート① — 計算ミス型](09_mistakes_calc.ja.html) | 賛否討論 | ロピタルの計算が間違う最もよくある理由は何で、どんな習慣で防げるだろうか？ |
| 10 | [間違いノート② — 条件違反型](10_mistakes_conditions.ja.html) | 1対1の討論 | 0/0も確認し、手順も守ったのに、ロピタルが間違った結論を出すのはなぜ起きるのか？ |
| 11 | [歴史とAI — ベルヌーイの手紙からコンピュータまで](11_history_ai.ja.html) | 発表 + 質疑応答 | このルールはなぜロピタルの名前で呼ばれるのか? そして、コンピュータと AI は「近づいていく先の値」をどう扱うのか? |
| 12 | [総合 — 期末の小テストと卒業発表](12_final_review.ja.html) | 小テスト + 卒業発表 | 初めて見る極限の問題を受けたとき、どんな順序で考えれば、ロピタルを正しく使え、間違えずに済むでしょうか? |
| 最後の章 | [実践演習場](practice/index.ja.html) | シミュレーター | ドローン速度計工場 · 複利銀行 · AI採点室を運営しながら「近づくときの値」を直接扱うと？ |

基本コース: 01〜07, 09, 11, 12 → 実践演習場 · 応用: 08, 10（各章の3ステップは折りたたんであります）

## 構成

- `index.html`, `NN_*.html`, `practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザの保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1.js, w2.js`）、実践演習場（`practice.js`）、キャラクター画像（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）
- `tools/make_covers.py` — ピクセルアート代替の表紙、`tools/check_pages.py` — ヘッドレスChromeによる点検（390・1280px、コンソールエラー、空のキャラクター画像、対決）
- `img/source/` — 原資料のインフォグラフィック（ユーザー提供）、`img/cover/`・`img/og/` — 表紙と共有プレビュー
- `docs/IMG_specs.md` — 表紙の現状、`docs/COVER_PROMPTS_lhopital_pixel.md` — ジェンスパーク用の画像プロンプト（表紙14 + 説明画像12）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・検証の記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査の結果
- `cover_manifest.json` — 表紙・オントロジー現況ボードの接続ファイル

文 · アン・サンソン (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (株)M-Robo 代表

---

<a id="uz"></a>

# L'Hôpital darsxonasi — 0/0 sirini ochadigan dars

Hosila hali chalkash bo'lgan talabalar ham tushunishi uchun tayyorlangan **L'Hôpital teoremasi** bo'yicha ilmiy-tadqiqot seriyasi. matharium «L'Hôpital's Rule» infografikasi va L'Hôpital qoidasini noto'g'ri qo'llash bo'yicha matn asosida: limit → 0/0 → og'ish va hosila → urinma yaqinlashishi → L'Hôpital teoremasi → takrorlash, ∞/∞ va shaklni o'zgartirish → ikkita xatolar daftari → tarix va AI tartibida 12 bobga bo'lingan. Har bobda boshqacha dars shakli (1:1 munozara, guruh topshirig'i, hisoblash bellashuvi, taqdimot darsi, rolli o'yin, ha/yo'q munozarasi, viktorina va boshqalar) ishlatilgan.

- Doktor: Doktor · Yordamchilar: Meva pashshasi tadqiqotchisi, AbaBot · Talabalar: stajyor Sia, stajyor Moa, yordamchi Haru, nomalum X1·X2·X3
- 1-guruh «surat guruhi»: Sia·Haru·X1 / 2-guruh «maxraj guruhi»: Moa·X2·X3 (L'Hôpital surat va maxrajni alohida differensiallaydi)

**Bevosita ko'rish:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriyani koreys tilidagi asl nusxada va 6 ta tarjimada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys tilidagi sahifaga birinchi marta kirsangiz va brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi sahifaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shilsa, o'sha tilda darhol ochiladi.
- Tarjima fayllari `nom.til_kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita ko'rish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Asosiy savol |
|---|---|---|---|
| 00 | [Oriyentatsiya](index.uz.html) | Oriyentatsiya | 0 ÷ 0 ko'rinishidagi ifodaning haqiqiy qiymatini qanday topamiz? Va bu usul qachon xato beradi? |
| 01 | [Limit — yaqinlashish va tenglashish](01_limits.uz.html) | Birinchi ma'ruza + test | x ni 2 ga «qo'ymasdan» yaqinlashtirsangiz ham, ifodaning qiymati qayerga intilishini bilish mumkinmi? |
| 02 | [0/0 topishmog'i — aniqlanmagan ko'rinish](02_zero_over_zero.uz.html) | 1:1 munozara | Surat ham, maxraj ham 0 ga intilsa, ifodaning limiti nega yagona bo'lib chiqmaydi? |
| 03 | [Og'ish va hosilani qayta tushunish](03_slope_derivative.uz.html) | Guruh topshirig'i | Egri chiziqdagi «bitta nuqta»da og'ishni, nuqta yagona bo'lsa, qanday o'lchash mumkin? |
| 04 | [Kattalashtirsang — to'g'ri chiziq: urinma va ikki funksiya nisbati](04_tangent_ratio.uz.html) | Taqdimot darsi | Ikki funksiya bir nuqtada bir vaqtda 0 bo'lganda, o'sha yaqinda ularning qiymatlari nisbati nega «og'ishlar nisbati»ga teng bo'ladi? |
| 05 | [L'Hôpital teoremasi — surat va maxrajni alohida differensiallash](05_lhopital_rule.uz.html) | Hisoblash bellashuvi | 0/0 yoki ∞/∞ ko'rinishdagi limitni surat va maxrajni alohida differensiallab hisoblash qachon mumkin? |
| 06 | [Yana bir marta differensiallash — takrorlash va to'xtash](06_repeat_and_stop.uz.html) | Guruh munozarasi | L'Hôpital bilan differensiallagandan keyin ham yana 0/0 chiqsa nima qilamiz? Qachon to'xtash kerak? |
| 07 | [Cheksizlik poygasi — ∞/∞ va o'sish tezligi](07_infinity_race.uz.html) | Hisoblash bellashuvi | Surat va maxraj ikkalasi cheksiz ortganda, ularning nisbati qayerga boradi? Bu yerda ham L'Hôpital ishlaydimi? |
| 08 | [Shaklini o'zgartirib yozish — 0·∞, 1^∞, ∞−∞](08_other_forms.uz.html) | Rolli o'yin darsi | 0 × ∞ yoki 1^∞ kabi kasr bo'lmagan aniqlanmagan ko'rinishlarni L'Hôpital qo'llanadigan shaklga qanday keltirish mumkin? |
| 09 | [Xatolar daftari ① — hisoblash xatolari](09_mistakes_calc.uz.html) | Ha/yo'q munozarasi | L'Hôpital hisobida eng ko'p uchraydigan xato sabablari qanday va ularni qanday odat bilan oldini olish mumkin? |
| 10 | [Xatolar daftari ② — shartlar buzilishi](10_mistakes_conditions.uz.html) | 1:1 munozara | 0/0 ekanini tekshirib, qadamlarni ham to'g'ri bajarsangiz ham, L'Hôpital nega noto'g'ri natija berishi mumkin? |
| 11 | [Tarix va AI — Bernulli xatidan kompyuterigacha](11_history_ai.uz.html) | Taqdimot + savol-javob | Bu qoida nega L'Hôpital nomi bilan ataladi? Kompyuter va AI «yaqinlashgandagi qiymat»ni qanday hal qiladi? |
| 12 | [Yakun — yakuniy test va bitiruv taqdimoti](12_final_review.uz.html) | Test + bitiruv taqdimoti | Ilgari ko'rilmagan limit masalasi berilganda, L'Hôpital'ni to'g'ri va xatosiz qo'llash uchun qanday tartibda fikrlash kerak? |
| Oxirgi bob | [Amaliy mashg'ulot xonasi](practice/index.uz.html) | Simulyator | Dron tezlik o'lchagich zavodi, murakkab foiz banki va AI baholash xonasini boshqarib, «yaqinlashgandagi qiymat»ni bevosita hal qilsak? |

Asosiy kurs: 01–07, 09, 11, 12 → amaliy mashg'ulot xonasi · Chuqur kurs: 08, 10 (har bobdagi 3-bosqich yig'ilgan holda)

## Tuzilma

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan yuklanadi, brauzer xotirasidan foydalanilmaydi)
- `assets/` — umumiy uslub (`lab.css`), personajlar, atamalar, viktorina va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1.js, w2.js`), amaliy mashg'ulot xonasi (`practice.js`), personaj rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar mazmuni ma'lumotlari, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`)
- `tools/make_covers.py` — piksel-art muqova zaxirasi, `tools/check_pages.py` — headless Chrome tekshiruvi (390·1280px, konsol xatolari, bo'sh personaj rasmlari, bellashuv)
- `img/source/` — asl infografika (foydalanuvchi taqdim etgan), `img/cover/`·`img/og/` — muqovalar va ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqovalar holati, `docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark uchun rasm so'rovlari (muqova 14 + tushuntirish rasmi 12), `docs/WORK_NOTES.md` — faktlar kartasi, asl manbani tuzatish, tekshiruv va sinov yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi natijalari
- `cover_manifest.json` — muqovalar va onto-holat jadvali uchun bog'lovchi fayl

Muallif · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · M-Robo kompaniyasi rahbari

---

<a id="ru"></a>

# Кабинет Лопиталя — урок о сущности 0/0

Серия исследовательских разборов **правила Лопиталя**, рассчитанная даже на тех, кому производная пока непонятна. Основана на инфографике matharium «L'Hôpital's Rule» и статье о типичных ошибках применения правила Лопиталя. Разделена на 12 глав: пределы → 0/0 → наклон и производная → касательная и приближение → правило Лопиталя → повторение, ∞/∞ и преобразования → два разбора ошибок → история и ИИ. В каждой главе свой формат занятий (дискуссия 1 на 1, групповое задание, битва вычислений, доклад, ролевая игра, дебаты, квиз и др.).

- Доктор — учитель · Исследователь-дрозофила, АбаБот — ассистенты · Студенты: стажёры Сия и Моа, ассистент Хару, неизвестные X1·X2·X3
- 1 группа «числительная»: Сия, Хару, X1 / 2 группа «знаменательная»: Моа, X2, X3 (правило Лопиталя дифференцирует числитель и знаменатель отдельно)

**Открыть сразу:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Эта серия доступна на корейском языке (оригинал) и на шести иностранных языках.

- Как выбрать: в верхнем меню выберите окно 🌐 «Язык» или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, страница откроется сразу.
- Чтобы сразу открыть страницу на нужном языке, добавьте в конец адреса что-то вроде `?lang=en`.
- Файлы переводов имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятий | Ключевой вопрос |
|---|---|---|---|
| 00 | [Вводное занятие](index.ru.html) | Вводное занятие | Как найти истинное значение выражения, похожего на 0 ÷ 0? И когда этот способ даёт сбой? |
| 01 | [Пределы — приближение и совпадение](01_limits.ru.html) | Вводная лекция + короткий тест | Можно ли понять, к чему стремится значение выражения, если не подставлять x = 2, а только приближаться? |
| 02 | [Загадка 0/0 — неопределённый вид](02_zero_over_zero.ru.html) | Дискуссия 1 на 1 | Почему предел выражения, у которого и числитель, и знаменатель стремятся к нулю, не определяется однозначно? |
| 03 | [Наклон и производная заново](03_slope_derivative.ru.html) | Групповое задание | Как измерить наклон в «одной точке» кривой, если точка всего одна? |
| 04 | [Увеличиваем — прямая: касательная и отношение двух функций](04_tangent_ratio.ru.html) | Доклад | Если две функции одновременно обращаются в 0 в одной точке, почему отношение двух значений рядом с ней совпадает с «отношением наклонов»? |
| 05 | [Правило Лопиталя — дифференцируем числитель и знаменатель отдельно](05_lhopital_rule.ru.html) | Битва вычислений | Когда можно найти предел выражения вида 0/0 или ∞/∞, дифференцируя числитель и знаменатель по отдельности? |
| 06 | [Ещё одна производная — повторение и остановка](06_repeat_and_stop.ru.html) | Групповое обсуждение | Что делать, если после дифференцирования по Лопиталю снова получилось 0/0? И когда остановиться? |
| 07 | [Гонка бесконечностей — ∞/∞ и скорости роста](07_infinity_race.ru.html) | Битва вычислений | Что происходит, когда числитель и знаменатель оба бесконечно растут? Куда стремится отношение? Работает ли здесь Лопиталь? |
| 08 | [Преобразование к нужному виду — 0·∞, 1^∞, ∞−∞](08_other_forms.ru.html) | Ролевая игра | Как превратить неопределённости вроде 0 × ∞ или 1^∞, которые не являются дробями, в вид, где можно применить правило Лопиталя? |
| 09 | [Разбор ошибок ① — вычислительные ошибки](09_mistakes_calc.ru.html) | Дебаты «за и против» | Какая самая частая причина ошибок в вычислениях при применении правила Лопиталя и какой привычкой их можно избежать? |
| 10 | [Разбор ошибок ② — нарушение условий](10_mistakes_conditions.ru.html) | Дискуссия 1 на 1 | Даже если проверили 0/0 и соблюли процедуру, почему правило Лопиталя иногда выдаёт неверный результат? |
| 11 | [История и ИИ — от письма Бернулли до компьютеров](11_history_ai.ru.html) | Доклад + вопросы | Почему правило называется именем Лопиталя? И как компьютер и ИИ работают со значением «при приближении»? |
| 12 | [Итоги — финальный квиз и защита проекта](12_final_review.ru.html) | Квиз + защита проекта | Получив незнакомую задачу на предел, в каком порядке стоит рассуждать, чтобы правильно применить правило Лопиталя и не ошибиться? |
| Последняя глава | [Практический полигон](practice/index.ru.html) | Симулятор | Что будет, если управлять заводом измерения скорости дронов, банком сложных процентов и центром проверки ИИ, работая со значением «при приближении» на практике? |

Базовый курс: 01–07, 09, 11, 12 → практический полигон · Углублённый: 08, 10 (три шага в каждой главе свёрнуты)

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешние запросы только для шрифтов, хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, квизы и битвы (`lab.js`), рисунки-опыты (`widgets.js` ← `assets/src/w1.js, w2.js`), практический полигон (`practice.js`), рисунки персонажей (`sprites.js`), индекс знаний и пакет (`js/kgx.js`)
- `content/` — данные контента по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`)
- `tools/make_covers.py` — пиксель-арт обложки-заменители, `tools/check_pages.py` — проверка в headless Chrome (390·1280 px, ошибки консоли, пустые рисунки персонажей, битвы)
- `img/source/` — исходные инфографики (предоставлены пользователем), `img/cover/`·`img/og/` — обложки и превью для публикации
- `docs/IMG_specs.md` — статус обложек, `docs/COVER_PROMPTS_lhopital_pixel.md` — промпты для рисунков (14 обложек + 12 иллюстраций), `docs/WORK_NOTES.md` — карточки фактов, исправления исходного материала, проверки расчётов и журнал верификации, `docs/PERSONA_REVIEW.md` — результаты проверки персонажей
- `cover_manifest.json` — файл связи для статуса обложек и онтологии

Автор · Ан Сансун (https://adminmrobo.github.io/who_am_i/who_am_i.html) · генеральный директор M-Robo

---

<a id="vi"></a>

# Lớp L'Hôpital — Bài giảng làm rõ bản chất của 0/0

Đây là loạt bài giải thích trong phòng nghiên cứu về **định lý L'Hôpital**, được viết để cả những học viên còn chưa rõ về đạo hàm vẫn có thể theo kịp. Dựa trên infographic «L'Hôpital's Rule» của matharium và bài tổng hợp các ví dụ dùng sai quy tắc L'Hôpital, nội dung được chia thành 12 chương theo thứ tự: giới hạn → 0/0 → độ dốc và đạo hàm → xấp xỉ tiếp tuyến → định lý L'Hôpital → lặp, ∞/∞ và biến đổi → hai sổ lỗi → lịch sử và AI. Mỗi chương dùng một hình thức lớp học khác nhau (tranh luận 1:1, bài tập nhóm, đấu tính toán, thuyết trình, nhập vai, tranh luận đúng sai, kiểm tra ngắn, v.v.).

- Giảng viên: Tiến sĩ · Trợ giảng: Nhà nghiên cứu Ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, Bí mật X1·X2·X3
- Nhóm 1 «nhóm tử số» Sia·Haru·X1 / Nhóm 2 «nhóm mẫu số» Moa·X2·X3 (vì L'Hôpital lấy đạo hàm riêng tử và mẫu)

**Xem ngay:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html (mở khi bật GitHub Pages)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là một ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản dịch tương ứng. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp học | Câu hỏi cốt lõi |
|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | Làm sao tìm được giá trị thật của biểu thức trông như 0 ÷ 0? Và phương pháp đó khi nào thì sai? |
| 01 | [Giới hạn — tiến lại gần và tiến tới cùng một giá trị](01_limits.vi.html) | Bài giảng mở đầu + kiểm tra ngắn | Không cần thay x = 2 vào, chỉ cần tiến dần tới 2, liệu có biết giá trị của biểu thức sẽ đi về đâu không? |
| 02 | [Bài toán 0/0 — dạng không xác định](02_zero_over_zero.vi.html) | Tranh luận 1:1 | Vì sao giới hạn của biểu thức mà cả tử lẫn mẫu đều tiến về 0 không được xác định duy nhất? |
| 03 | [Nhìn lại độ dốc và đạo hàm](03_slope_derivative.vi.html) | Bài tập nhóm | Độ dốc tại «một điểm» trên đường cong — nếu chỉ có một điểm thì đo bằng cách nào? |
| 04 | [Phóng to thì thành đường thẳng — tiếp tuyến và tỉ số hai hàm số](04_tangent_ratio.vi.html) | Buổi thuyết trình | Khi hai hàm cùng bằng 0 tại một điểm, vì sao tỉ lệ giá trị gần đó lại bằng “tỉ lệ độ dốc”? |
| 05 | [Định lý L'Hôpital — lấy đạo hàm riêng tử và mẫu](05_lhopital_rule.vi.html) | Đấu tính toán | Khi nào thì có thể tính giới hạn của biểu thức dạng 0/0 hoặc ∞/∞ bằng cách đạo hàm riêng tử và mẫu? |
| 06 | [Lấy đạo hàm thêm lần nữa — lặp và dừng](06_repeat_and_stop.vi.html) | Tranh luận nhóm | Đã đạo hàm theo L'Hôpital mà vẫn 0/0 thì làm sao? Và khi nào thì nên dừng? |
| 07 | [Cuộc đua vô cực — ∞/∞ và tốc độ tăng trưởng](07_infinity_race.vi.html) | Đấu tính toán | Khi cả tử và mẫu đều tăng vô hạn, tỉ số của chúng sẽ đi về đâu? L'Hôpital có dùng được ở đây không? |
| 08 | [Biến đổi để dùng — 0·∞, 1^∞, ∞−∞](08_other_forms.vi.html) | Lớp nhập vai | Những dạng vô định không phải phân số như 0 × ∞ hay 1^∞ sẽ được biến đổi thế nào để áp dụng được L'Hôpital? |
| 09 | [Sổ lỗi ① — lỗi tính toán](09_mistakes_calc.vi.html) | Tranh luận đúng sai | Nguyên nhân phổ biến nhất khiến phép tính L'Hôpital sai là gì, và có thể phòng tránh bằng thói quen nào? |
| 10 | [Sổ lỗi ② — vi phạm điều kiện](10_mistakes_conditions.vi.html) | Tranh luận 1:1 | Dù đã kiểm tra 0/0 và làm đúng quy trình, vì sao L'Hôpital vẫn có thể cho kết luận sai? |
| 11 | [Lịch sử và AI — từ lá thư của Bernoulli đến máy tính](11_history_ai.vi.html) | Thuyết trình + hỏi đáp | Vì sao quy tắc này mang tên L'Hôpital? Và máy tính với AI xử lý "giá trị khi tiến gần" như thế nào? |
| 12 | [Tổng hợp — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](12_final_review.vi.html) | Kiểm tra ngắn + thuyết trình tốt nghiệp | Khi gặp một bài toán giới hạn lạ, nên suy nghĩ theo thứ tự nào để dùng L'Hôpital đúng và không sai? |
| Chương cuối | [Phòng luyện tập thực hành](practice/index.vi.html) | Mô phỏng | Nếu vận hành xưởng đo tốc độ drone, ngân hàng lãi kép và phòng chấm điểm AI để trực tiếp xử lý «giá trị khi tiến gần» thì sao? |

Lộ trình cơ bản: 01~07, 09, 11, 12 → phòng luyện tập thực hành · Nâng cao: 08, 10 (3 bước trong mỗi chương được gấp lại)

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đấu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1.js, w2.js`), phòng luyện tập (`practice.js`), tranh nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script lắp ráp (`python3 tools/build.py`)
- `tools/make_covers.py` — ảnh bìa pixel art thay thế, `tools/check_pages.py` — kiểm tra bằng Chrome không giao diện (390·1280px, lỗi console, tranh nhân vật trống, đấu)
- `img/source/` — infographic gốc (do người dùng cung cấp), `img/cover/`·`img/og/` — ảnh bìa và ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — hiện trạng ảnh bìa, `docs/COVER_PROMPTS_lhopital_pixel.md` — prompt vẽ cho Genspark (14 ảnh bìa + 12 hình minh họa), `docs/WORK_NOTES.md` — thẻ sự kiện·sửa tài liệu gốc·kiểm tra lại·ghi chép xác minh, `docs/PERSONA_REVIEW.md` — kết quả kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết cho bảng theo dõi ảnh bìa và ontology

Biên soạn · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · Giám đốc điều hành M-Robo

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# ロピタル教室 — 0/0の正体を明かす授業

微分がまだ混乱しやすい学生にもついてこられるように作った、**ロピタルの定理**の研究室解説シリーズです。matharium「L'Hôpital's Rule」インフォグラフィックとロピタルの誤用事例のまとめ記事を土台に、極限 → 0/0 → 傾きと微分 → 接線近似 → ロピタルの定理 → 繰り返し・∞/∞・作り替え → 間違いノート2冊 → 歴史とAI の順に12章へ分けました。各章は授業形式（1対1の討論、班ごとの課題、計算バトル、発表授業、ロールプレイ、賛否討論、小テストなど）を変えて進めます。

- 先生: 博士 · 助教: ショウジョウバエ研究員、アバボット · 受講生: インターンのシア、インターンのモア、助手のハル、未公開 X1・X2・X3
- 1班「分子班」シア・ハル・X1 / 2班「分母班」モア・X2・X3（ロピタルは分子と分母を別々に微分するからです）

**すぐ見る:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html （GitHub Pagesを有効にすると開けます）

## 言語

このシリーズは韓国語の原本と、外国語版6つで読めます。

- 選び方: 画面最上部のメニューにある🌐言語選択の箱、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版に移動します。翻訳版のURLから入った場合はそのまま開きます。
- URLの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形式です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 章 | タイトル | 授業形式 | 中心の問い |
|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | 0 ÷ 0のように見える式の本当の値は、どうやって求めるのだろうか？ そして、その方法はいつ間違えるのだろうか？ |
| 01 | [極限 — 近づくことと等しくなること](01_limits.ja.html) | 最初の講義 + 小テスト | xを2に「入れずに」近づけるだけで、式の値がどこへ向かうかわかるだろうか？ |
| 02 | [0/0のなぞ — 決まらない形](02_zero_over_zero.ja.html) | 1対1の討論 | 分子も0、分母も0へ向かう式の極限は、なぜ一つに決まらないのか？ |
| 03 | [傾きと微分を組み直す](03_slope_derivative.ja.html) | 班ごとの課題 | 曲線上の「一点」での傾きは、点が一つしかないのにどうやって測れるのか？ |
| 04 | [拡大すると直線 — 接線と2つの関数の比](04_tangent_ratio.ja.html) | 発表授業 | 二つの関数が同じ点で同時に 0 になるとき、その近くで二つの値の比はなぜ「傾きの比」と同じになるのか？ |
| 05 | [ロピタルの定理 — 上と下を別々に微分する](05_lhopital_rule.ja.html) | 計算バトル | 0/0や∞/∞の式の極限を、分子と分母を別々に微分して求めてよいのはいつだろうか？ |
| 06 | [もう一度微分 — 繰り返しと止めどき](06_repeat_and_stop.ja.html) | 班ごとの討論 | ロピタルで微分したのに、まだ0/0になったらどうする？ そしていつ止めるべきだろうか？ |
| 07 | [無限大の競争 — ∞/∞と伸びる速さ](07_infinity_race.ja.html) | 計算バトル | 分子と分母がともに果てしなく大きくなるとき、その比はどこへ向かうのか？ ロピタルはここでも使えるのか？ |
| 08 | [作り替えて書く — 0·∞, 1^∞, ∞−∞](08_other_forms.ja.html) | ロールプレイ授業 | 0 × ∞ や 1^∞ のように分数ではない不定形は、どうすればロピタルを使える形に変えられるか？ |
| 09 | [間違いノート① — 計算ミス型](09_mistakes_calc.ja.html) | 賛否討論 | ロピタルの計算が間違う最もよくある理由は何で、どんな習慣で防げるだろうか？ |
| 10 | [間違いノート② — 条件違反型](10_mistakes_conditions.ja.html) | 1対1の討論 | 0/0も確認し、手順も守ったのに、ロピタルが間違った結論を出すのはなぜ起きるのか？ |
| 11 | [歴史とAI — ベルヌーイの手紙からコンピュータまで](11_history_ai.ja.html) | 発表 + 質疑応答 | このルールはなぜロピタルの名前で呼ばれるのか? そして、コンピュータと AI は「近づいていく先の値」をどう扱うのか? |
| 12 | [総合 — 期末の小テストと卒業発表](12_final_review.ja.html) | 小テスト + 卒業発表 | 初めて見る極限の問題を受けたとき、どんな順序で考えれば、ロピタルを正しく使え、間違えずに済むでしょうか? |
| 最後の章 | [実践演習場](practice/index.ja.html) | シミュレーター | ドローン速度計工場 · 複利銀行 · AI採点室を運営しながら「近づくときの値」を直接扱うと？ |

基本コース: 01〜07, 09, 11, 12 → 実践演習場 · 応用: 08, 10（各章の3ステップは折りたたんであります）

## 構成

- `index.html`, `NN_*.html`, `practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザの保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1.js, w2.js`）、実践演習場（`practice.js`）、キャラクター画像（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）
- `tools/make_covers.py` — ピクセルアート代替の表紙、`tools/check_pages.py` — ヘッドレスChromeによる点検（390・1280px、コンソールエラー、空のキャラクター画像、対決）
- `img/source/` — 原資料のインフォグラフィック（ユーザー提供）、`img/cover/`・`img/og/` — 表紙と共有プレビュー
- `docs/IMG_specs.md` — 表紙の現状、`docs/COVER_PROMPTS_lhopital_pixel.md` — ジェンスパーク用の画像プロンプト（表紙14 + 説明画像12）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・検証の記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査の結果
- `cover_manifest.json` — 表紙・オントロジー現況ボードの接続ファイル

文 · アン・サンソン (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (株)M-Robo 代表

---

<a id="en"></a>

# L'Hôpital Class — The lesson that uncovers what 0/0 really is

This is a research-lab explainer series on **L'Hôpital's Rule**, written so that students who find differentiation confusing can still follow. Based on matharium's "L'Hôpital's Rule" infographic and a summary article on L'Hôpital misuse cases, it is split into 12 chapters in this order: limits → 0/0 → slopes and derivatives → tangent approximation → L'Hôpital's Rule → repetition, ∞/∞, and rewriting → two mistake-note volumes → history and AI. Each chapter uses a different class format (1:1 debate, group project, calculation battle, presentation class, role-play, pro/con debate, pop quiz, etc.).

- Teacher: the Doctor · TAs: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, secret X1·X2·X3
- Team 1 "Numerator team": Sia·Haru·X1 / Team 2 "Denominator team": Moa·X2·X3 (because L'Hôpital differentiates numerator and denominator separately)

**View it now:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Automatic switching: on your first visit to a Korean page, if your browser language is a supported one, you are moved to that language edition. If you open a translated URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open directly in that language.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View it now |
|---|---|---|
| 한국어 | `index.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Core question |
|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | How can we find the true value of an expression that looks like 0 ÷ 0? And when does that method fail? |
| 01 | [Limits — getting close and becoming equal](01_limits.en.html) | First lecture + pop quiz | Without plugging in x = 2, can you still tell where the value of the expression is heading as x approaches 2? |
| 02 | [The 0/0 puzzle — an undetermined form](02_zero_over_zero.en.html) | 1:1 debate | Why can't the limit of an expression where both numerator and denominator head to 0 be determined uniquely? |
| 03 | [Rethinking slopes and derivatives](03_slope_derivative.en.html) | Group project | How can we measure the slope at a single point on a curve, when there's only one point? |
| 04 | [Zoom in and it's a straight line — tangents and the ratio of two functions](04_tangent_ratio.en.html) | Presentation class | When two functions both reach 0 at the same point, why does their ratio near that point equal the ratio of their slopes? |
| 05 | [L'Hôpital's Rule — differentiate top and bottom separately](05_lhopital_rule.en.html) | Calculation battle | When is it valid to find the limit of a 0/0 or ∞/∞ expression by differentiating numerator and denominator separately? |
| 06 | [Differentiate once more — repetition and stopping](06_repeat_and_stop.en.html) | Group discussion | What if you apply L'Hôpital and still get 0/0? And when should you stop? |
| 07 | [The infinity race — ∞/∞ and growth speeds](07_infinity_race.en.html) | Calculation battle | When both the numerator and denominator grow endlessly, where does their ratio go? Can L'Hôpital be used here too? |
| 08 | [Rewrite to fit — 0·∞, 1^∞, ∞−∞](08_other_forms.en.html) | Role-play class | How can indeterminate forms that aren't fractions, like 0 × ∞ or 1^∞, be turned into a form where L'Hôpital can be used? |
| 09 | [Mistake notes ① — calculation slips](09_mistakes_calc.en.html) | Pro/con debate | Why does L'Hôpital's rule go wrong most often in calculations, and what habit prevents it? |
| 10 | [Mistake notes ② — violated conditions](10_mistakes_conditions.en.html) | 1:1 debate | Even when you've confirmed 0/0 and followed the procedure, why does L'Hôpital sometimes give a wrong conclusion? |
| 11 | [History and AI — from Bernoulli's letter to computers](11_history_ai.en.html) | Presentation + Q&A | Why is this rule named after L'Hôpital? And how do computers and AI handle the "value when approaching"? |
| 12 | [Synthesis — the final quiz and graduation presentation](12_final_review.en.html) | Pop quiz + graduation presentation | When handed an unfamiliar limit problem, what order of thinking lets you apply L'Hôpital correctly without mistakes? |
| Final chapter | [Practice workshop](practice/index.en.html) | Simulator | Run a drone speedometer factory, a compound interest bank, and an AI grading room, and work directly with "the value when approaching"? |

Basic track: 01–07, 09, 11, 12 → practice workshop · Advanced: 08, 10 (the 3-step sections in each chapter are collapsed)

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, glossary, quizzes, and battles (`lab.js`), picture experiments (`widgets.js` ← `assets/src/w1.js, w2.js`), practice workshop (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`)
- `tools/make_covers.py` — pixel-art replacement covers; `tools/check_pages.py` — headless Chrome checks (390 and 1280px, console errors, empty character art, battles)
- `img/source/` — source infographic (supplied by the user); `img/cover/` and `img/og/` — covers and share previews
- `docs/IMG_specs.md` — cover status; `docs/COVER_PROMPTS_lhopital_pixel.md` — image prompts for Genspark (14 covers + 12 explanatory images); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and verification records; `docs/PERSONA_REVIEW.md` — persona review results
- `cover_manifest.json` — link file for the cover and ontology status board

Written by Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · CEO, M-Robo Inc.

---

<a id="zh"></a>

# 洛必达教室 — 揭开 0/0 真面目的课

这是为了让对微分仍感到困惑的学生也能跟上而制作的**洛必达法则**研究室讲解系列。以 matharium「L'Hôpital's Rule」信息图和洛必达误用案例整理文章为基础，按 极限 → 0/0 → 斜率与导数 → 切线近似 → 洛必达法则 → 重复、∞/∞与变形 → 两本错题本 → 历史与AI 的顺序分为12章。每章采用不同的授课形式（1对1讨论、小组作业、计算对决、展示课、角色扮演、正反方辩论、小测验等）。

- 教授：博士 · 助教：果蝇研究员、算盘宝 · 学员：实习生西娅、实习生茉雅、助手小Haru、未公开 X1·X2·X3
- 第1组「分子组」西娅·小Haru·X1 / 第2组「分母组」茉雅·X2·X3（因为洛必达法则是分别对分子和分母求导的）

**直接查看：** https://adminmrobo.github.io/adminmrobo-lhopital_lab/（开启 GitHub Pages 后即可访问）

## 语言

本系列有韩语原版和6种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文网址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 章 | 标题 | 授课形式 | 核心问题 |
|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | 看起来像 0 ÷ 0 的式子，真正的值该怎么求？而这个方法又在什么时候会出错？ |
| 01 | [极限 — 无限接近与最终相等](01_limits.zh.html) | 开场讲解 + 小测验 | 不把x代入2，只让它不断靠近，能知道式子的值会趋向哪里吗？ |
| 02 | [0/0之谜 — 不确定的形式](02_zero_over_zero.zh.html) | 1对1讨论 | 分子和分母都趋向 0 的式子，为什么极限不能唯一确定？ |
| 03 | [重新理解斜率与导数](03_slope_derivative.zh.html) | 小组作业 | 曲线上“一个点”的斜率，只有一个点，怎么测量？ |
| 04 | [放大即为直线 — 切线与两个函数之比](04_tangent_ratio.zh.html) | 展示课 | 两个函数在同一点同时为0时，它们附近两个值之比为什么会等于“斜率之比”？ |
| 05 | [洛必达法则 — 分子分母分别求导](05_lhopital_rule.zh.html) | 计算对决 | 对于 0/0 或 ∞/∞ 形式的极限,什么时候可以分别对分子和分母求导再求极限? |
| 06 | [再求一次导 — 重复与停止](06_repeat_and_stop.zh.html) | 小组讨论 | 用洛必达求导后仍是0/0，该怎么办？什么时候该停止？ |
| 07 | [无穷大竞赛 — ∞/∞与增长速度](07_infinity_race.zh.html) | 计算对决 | 分子与分母都无限增大时，它们的比会趋向何处？洛必达在这里也能用吗？ |
| 08 | [变形后使用 — 0·∞、1^∞、∞−∞](08_other_forms.zh.html) | 角色扮演课 | 像0 × ∞或1^∞这样不是分数的不定式，怎样变形成能用洛必达的形式？ |
| 09 | [错题本① — 计算失误型](09_mistakes_calc.zh.html) | 正反方辩论 | 洛必达计算出错最常见的原因是什么？用什么习惯可以避免？ |
| 10 | [错题本② — 违反条件型](10_mistakes_conditions.zh.html) | 1对1讨论 | 0/0 也确认了，步骤也遵守了，洛必达为什么还会得出荒谬的结论？ |
| 11 | [历史与AI — 从伯努利的信到计算机](11_history_ai.zh.html) | 展示 + 问答 | 这条法则为什么以洛必达之名流传？而电脑和 AI 又如何处理「逼近时的值」？ |
| 12 | [综合 — 期末小测验与毕业报告](12_final_review.zh.html) | 小测验 + 毕业报告 | 遇到从未见过的极限题时，按怎样的顺序思考，才能正确使用洛必达法则而不出错？ |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | 经营无人机测速工厂、复利银行、AI评分室，亲手处理「趋近时的值」会怎样？ |

基础路线：01~07、09、11、12 → 实战练习场 · 进阶：08、10（每章的3个步骤均已折叠）

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 共用样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图像实验（`widgets.js` ← `assets/src/w1.js, w2.js`）、实战练习场（`practice.js`）、角色图（`sprites.js`）、知识索引·打包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`）
- `tools/make_covers.py` — 像素风替代封面，`tools/check_pages.py` — 无头Chrome检查（390·1280px、控制台错误、空角色图、对决）
- `img/source/` — 原始信息图（用户提供），`img/cover/`·`img/og/` — 封面与分享预览图
- `docs/IMG_specs.md` — 封面现状，`docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark 用图提示词（封面14 + 说明图12），`docs/WORK_NOTES.md` — 事实卡、原始资料修正、验算与验证记录，`docs/PERSONA_REVIEW.md` — 角色检查结果
- `cover_manifest.json` — 连接封面与本体现状看板的文件

撰文 · 安相善（https://adminmrobo.github.io/who_am_i/who_am_i.html）· M-Robo 公司 CEO

---

<a id="ja"></a>

# ロピタル教室 — 0/0の正体を明かす授業

微分がまだ混乱しやすい学生にもついてこられるように作った、**ロピタルの定理**の研究室解説シリーズです。matharium「L'Hôpital's Rule」インフォグラフィックとロピタルの誤用事例のまとめ記事を土台に、極限 → 0/0 → 傾きと微分 → 接線近似 → ロピタルの定理 → 繰り返し・∞/∞・作り替え → 間違いノート2冊 → 歴史とAI の順に12章へ分けました。各章は授業形式（1対1の討論、班ごとの課題、計算バトル、発表授業、ロールプレイ、賛否討論、小テストなど）を変えて進めます。

- 先生: 博士 · 助教: ショウジョウバエ研究員、アバボット · 受講生: インターンのシア、インターンのモア、助手のハル、未公開 X1・X2・X3
- 1班「分子班」シア・ハル・X1 / 2班「分母班」モア・X2・X3（ロピタルは分子と分母を別々に微分するからです）

**すぐ見る:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html （GitHub Pagesを有効にすると開けます）

## 言語

このシリーズは韓国語の原本と、外国語版6つで読めます。

- 選び方: 画面最上部のメニューにある🌐言語選択の箱、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版に移動します。翻訳版のURLから入った場合はそのまま開きます。
- URLの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形式です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 章 | タイトル | 授業形式 | 中心の問い |
|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | 0 ÷ 0のように見える式の本当の値は、どうやって求めるのだろうか？ そして、その方法はいつ間違えるのだろうか？ |
| 01 | [極限 — 近づくことと等しくなること](01_limits.ja.html) | 最初の講義 + 小テスト | xを2に「入れずに」近づけるだけで、式の値がどこへ向かうかわかるだろうか？ |
| 02 | [0/0のなぞ — 決まらない形](02_zero_over_zero.ja.html) | 1対1の討論 | 分子も0、分母も0へ向かう式の極限は、なぜ一つに決まらないのか？ |
| 03 | [傾きと微分を組み直す](03_slope_derivative.ja.html) | 班ごとの課題 | 曲線上の「一点」での傾きは、点が一つしかないのにどうやって測れるのか？ |
| 04 | [拡大すると直線 — 接線と2つの関数の比](04_tangent_ratio.ja.html) | 発表授業 | 二つの関数が同じ点で同時に 0 になるとき、その近くで二つの値の比はなぜ「傾きの比」と同じになるのか？ |
| 05 | [ロピタルの定理 — 上と下を別々に微分する](05_lhopital_rule.ja.html) | 計算バトル | 0/0や∞/∞の式の極限を、分子と分母を別々に微分して求めてよいのはいつだろうか？ |
| 06 | [もう一度微分 — 繰り返しと止めどき](06_repeat_and_stop.ja.html) | 班ごとの討論 | ロピタルで微分したのに、まだ0/0になったらどうする？ そしていつ止めるべきだろうか？ |
| 07 | [無限大の競争 — ∞/∞と伸びる速さ](07_infinity_race.ja.html) | 計算バトル | 分子と分母がともに果てしなく大きくなるとき、その比はどこへ向かうのか？ ロピタルはここでも使えるのか？ |
| 08 | [作り替えて書く — 0·∞, 1^∞, ∞−∞](08_other_forms.ja.html) | ロールプレイ授業 | 0 × ∞ や 1^∞ のように分数ではない不定形は、どうすればロピタルを使える形に変えられるか？ |
| 09 | [間違いノート① — 計算ミス型](09_mistakes_calc.ja.html) | 賛否討論 | ロピタルの計算が間違う最もよくある理由は何で、どんな習慣で防げるだろうか？ |
| 10 | [間違いノート② — 条件違反型](10_mistakes_conditions.ja.html) | 1対1の討論 | 0/0も確認し、手順も守ったのに、ロピタルが間違った結論を出すのはなぜ起きるのか？ |
| 11 | [歴史とAI — ベルヌーイの手紙からコンピュータまで](11_history_ai.ja.html) | 発表 + 質疑応答 | このルールはなぜロピタルの名前で呼ばれるのか? そして、コンピュータと AI は「近づいていく先の値」をどう扱うのか? |
| 12 | [総合 — 期末の小テストと卒業発表](12_final_review.ja.html) | 小テスト + 卒業発表 | 初めて見る極限の問題を受けたとき、どんな順序で考えれば、ロピタルを正しく使え、間違えずに済むでしょうか? |
| 最後の章 | [実践演習場](practice/index.ja.html) | シミュレーター | ドローン速度計工場 · 複利銀行 · AI採点室を運営しながら「近づくときの値」を直接扱うと？ |

基本コース: 01〜07, 09, 11, 12 → 実践演習場 · 応用: 08, 10（各章の3ステップは折りたたんであります）

## 構成

- `index.html`, `NN_*.html`, `practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザの保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1.js, w2.js`）、実践演習場（`practice.js`）、キャラクター画像（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）
- `tools/make_covers.py` — ピクセルアート代替の表紙、`tools/check_pages.py` — ヘッドレスChromeによる点検（390・1280px、コンソールエラー、空のキャラクター画像、対決）
- `img/source/` — 原資料のインフォグラフィック（ユーザー提供）、`img/cover/`・`img/og/` — 表紙と共有プレビュー
- `docs/IMG_specs.md` — 表紙の現状、`docs/COVER_PROMPTS_lhopital_pixel.md` — ジェンスパーク用の画像プロンプト（表紙14 + 説明画像12）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・検証の記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査の結果
- `cover_manifest.json` — 表紙・オントロジー現況ボードの接続ファイル

文 · アン・サンソン (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (株)M-Robo 代表

---

<a id="uz"></a>

# L'Hôpital darsxonasi — 0/0 sirini ochadigan dars

Hosila hali chalkash bo'lgan talabalar ham tushunishi uchun tayyorlangan **L'Hôpital teoremasi** bo'yicha ilmiy-tadqiqot seriyasi. matharium «L'Hôpital's Rule» infografikasi va L'Hôpital qoidasini noto'g'ri qo'llash bo'yicha matn asosida: limit → 0/0 → og'ish va hosila → urinma yaqinlashishi → L'Hôpital teoremasi → takrorlash, ∞/∞ va shaklni o'zgartirish → ikkita xatolar daftari → tarix va AI tartibida 12 bobga bo'lingan. Har bobda boshqacha dars shakli (1:1 munozara, guruh topshirig'i, hisoblash bellashuvi, taqdimot darsi, rolli o'yin, ha/yo'q munozarasi, viktorina va boshqalar) ishlatilgan.

- Doktor: Doktor · Yordamchilar: Meva pashshasi tadqiqotchisi, AbaBot · Talabalar: stajyor Sia, stajyor Moa, yordamchi Haru, nomalum X1·X2·X3
- 1-guruh «surat guruhi»: Sia·Haru·X1 / 2-guruh «maxraj guruhi»: Moa·X2·X3 (L'Hôpital surat va maxrajni alohida differensiallaydi)

**Bevosita ko'rish:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriyani koreys tilidagi asl nusxada va 6 ta tarjimada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys tilidagi sahifaga birinchi marta kirsangiz va brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi sahifaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shilsa, o'sha tilda darhol ochiladi.
- Tarjima fayllari `nom.til_kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita ko'rish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Asosiy savol |
|---|---|---|---|
| 00 | [Oriyentatsiya](index.uz.html) | Oriyentatsiya | 0 ÷ 0 ko'rinishidagi ifodaning haqiqiy qiymatini qanday topamiz? Va bu usul qachon xato beradi? |
| 01 | [Limit — yaqinlashish va tenglashish](01_limits.uz.html) | Birinchi ma'ruza + test | x ni 2 ga «qo'ymasdan» yaqinlashtirsangiz ham, ifodaning qiymati qayerga intilishini bilish mumkinmi? |
| 02 | [0/0 topishmog'i — aniqlanmagan ko'rinish](02_zero_over_zero.uz.html) | 1:1 munozara | Surat ham, maxraj ham 0 ga intilsa, ifodaning limiti nega yagona bo'lib chiqmaydi? |
| 03 | [Og'ish va hosilani qayta tushunish](03_slope_derivative.uz.html) | Guruh topshirig'i | Egri chiziqdagi «bitta nuqta»da og'ishni, nuqta yagona bo'lsa, qanday o'lchash mumkin? |
| 04 | [Kattalashtirsang — to'g'ri chiziq: urinma va ikki funksiya nisbati](04_tangent_ratio.uz.html) | Taqdimot darsi | Ikki funksiya bir nuqtada bir vaqtda 0 bo'lganda, o'sha yaqinda ularning qiymatlari nisbati nega «og'ishlar nisbati»ga teng bo'ladi? |
| 05 | [L'Hôpital teoremasi — surat va maxrajni alohida differensiallash](05_lhopital_rule.uz.html) | Hisoblash bellashuvi | 0/0 yoki ∞/∞ ko'rinishdagi limitni surat va maxrajni alohida differensiallab hisoblash qachon mumkin? |
| 06 | [Yana bir marta differensiallash — takrorlash va to'xtash](06_repeat_and_stop.uz.html) | Guruh munozarasi | L'Hôpital bilan differensiallagandan keyin ham yana 0/0 chiqsa nima qilamiz? Qachon to'xtash kerak? |
| 07 | [Cheksizlik poygasi — ∞/∞ va o'sish tezligi](07_infinity_race.uz.html) | Hisoblash bellashuvi | Surat va maxraj ikkalasi cheksiz ortganda, ularning nisbati qayerga boradi? Bu yerda ham L'Hôpital ishlaydimi? |
| 08 | [Shaklini o'zgartirib yozish — 0·∞, 1^∞, ∞−∞](08_other_forms.uz.html) | Rolli o'yin darsi | 0 × ∞ yoki 1^∞ kabi kasr bo'lmagan aniqlanmagan ko'rinishlarni L'Hôpital qo'llanadigan shaklga qanday keltirish mumkin? |
| 09 | [Xatolar daftari ① — hisoblash xatolari](09_mistakes_calc.uz.html) | Ha/yo'q munozarasi | L'Hôpital hisobida eng ko'p uchraydigan xato sabablari qanday va ularni qanday odat bilan oldini olish mumkin? |
| 10 | [Xatolar daftari ② — shartlar buzilishi](10_mistakes_conditions.uz.html) | 1:1 munozara | 0/0 ekanini tekshirib, qadamlarni ham to'g'ri bajarsangiz ham, L'Hôpital nega noto'g'ri natija berishi mumkin? |
| 11 | [Tarix va AI — Bernulli xatidan kompyuterigacha](11_history_ai.uz.html) | Taqdimot + savol-javob | Bu qoida nega L'Hôpital nomi bilan ataladi? Kompyuter va AI «yaqinlashgandagi qiymat»ni qanday hal qiladi? |
| 12 | [Yakun — yakuniy test va bitiruv taqdimoti](12_final_review.uz.html) | Test + bitiruv taqdimoti | Ilgari ko'rilmagan limit masalasi berilganda, L'Hôpital'ni to'g'ri va xatosiz qo'llash uchun qanday tartibda fikrlash kerak? |
| Oxirgi bob | [Amaliy mashg'ulot xonasi](practice/index.uz.html) | Simulyator | Dron tezlik o'lchagich zavodi, murakkab foiz banki va AI baholash xonasini boshqarib, «yaqinlashgandagi qiymat»ni bevosita hal qilsak? |

Asosiy kurs: 01–07, 09, 11, 12 → amaliy mashg'ulot xonasi · Chuqur kurs: 08, 10 (har bobdagi 3-bosqich yig'ilgan holda)

## Tuzilma

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan yuklanadi, brauzer xotirasidan foydalanilmaydi)
- `assets/` — umumiy uslub (`lab.css`), personajlar, atamalar, viktorina va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1.js, w2.js`), amaliy mashg'ulot xonasi (`practice.js`), personaj rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar mazmuni ma'lumotlari, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`)
- `tools/make_covers.py` — piksel-art muqova zaxirasi, `tools/check_pages.py` — headless Chrome tekshiruvi (390·1280px, konsol xatolari, bo'sh personaj rasmlari, bellashuv)
- `img/source/` — asl infografika (foydalanuvchi taqdim etgan), `img/cover/`·`img/og/` — muqovalar va ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqovalar holati, `docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark uchun rasm so'rovlari (muqova 14 + tushuntirish rasmi 12), `docs/WORK_NOTES.md` — faktlar kartasi, asl manbani tuzatish, tekshiruv va sinov yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi natijalari
- `cover_manifest.json` — muqovalar va onto-holat jadvali uchun bog'lovchi fayl

Muallif · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · M-Robo kompaniyasi rahbari

---

<a id="ru"></a>

# Кабинет Лопиталя — урок о сущности 0/0

Серия исследовательских разборов **правила Лопиталя**, рассчитанная даже на тех, кому производная пока непонятна. Основана на инфографике matharium «L'Hôpital's Rule» и статье о типичных ошибках применения правила Лопиталя. Разделена на 12 глав: пределы → 0/0 → наклон и производная → касательная и приближение → правило Лопиталя → повторение, ∞/∞ и преобразования → два разбора ошибок → история и ИИ. В каждой главе свой формат занятий (дискуссия 1 на 1, групповое задание, битва вычислений, доклад, ролевая игра, дебаты, квиз и др.).

- Доктор — учитель · Исследователь-дрозофила, АбаБот — ассистенты · Студенты: стажёры Сия и Моа, ассистент Хару, неизвестные X1·X2·X3
- 1 группа «числительная»: Сия, Хару, X1 / 2 группа «знаменательная»: Моа, X2, X3 (правило Лопиталя дифференцирует числитель и знаменатель отдельно)

**Открыть сразу:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Эта серия доступна на корейском языке (оригинал) и на шести иностранных языках.

- Как выбрать: в верхнем меню выберите окно 🌐 «Язык» или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, страница откроется сразу.
- Чтобы сразу открыть страницу на нужном языке, добавьте в конец адреса что-то вроде `?lang=en`.
- Файлы переводов имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятий | Ключевой вопрос |
|---|---|---|---|
| 00 | [Вводное занятие](index.ru.html) | Вводное занятие | Как найти истинное значение выражения, похожего на 0 ÷ 0? И когда этот способ даёт сбой? |
| 01 | [Пределы — приближение и совпадение](01_limits.ru.html) | Вводная лекция + короткий тест | Можно ли понять, к чему стремится значение выражения, если не подставлять x = 2, а только приближаться? |
| 02 | [Загадка 0/0 — неопределённый вид](02_zero_over_zero.ru.html) | Дискуссия 1 на 1 | Почему предел выражения, у которого и числитель, и знаменатель стремятся к нулю, не определяется однозначно? |
| 03 | [Наклон и производная заново](03_slope_derivative.ru.html) | Групповое задание | Как измерить наклон в «одной точке» кривой, если точка всего одна? |
| 04 | [Увеличиваем — прямая: касательная и отношение двух функций](04_tangent_ratio.ru.html) | Доклад | Если две функции одновременно обращаются в 0 в одной точке, почему отношение двух значений рядом с ней совпадает с «отношением наклонов»? |
| 05 | [Правило Лопиталя — дифференцируем числитель и знаменатель отдельно](05_lhopital_rule.ru.html) | Битва вычислений | Когда можно найти предел выражения вида 0/0 или ∞/∞, дифференцируя числитель и знаменатель по отдельности? |
| 06 | [Ещё одна производная — повторение и остановка](06_repeat_and_stop.ru.html) | Групповое обсуждение | Что делать, если после дифференцирования по Лопиталю снова получилось 0/0? И когда остановиться? |
| 07 | [Гонка бесконечностей — ∞/∞ и скорости роста](07_infinity_race.ru.html) | Битва вычислений | Что происходит, когда числитель и знаменатель оба бесконечно растут? Куда стремится отношение? Работает ли здесь Лопиталь? |
| 08 | [Преобразование к нужному виду — 0·∞, 1^∞, ∞−∞](08_other_forms.ru.html) | Ролевая игра | Как превратить неопределённости вроде 0 × ∞ или 1^∞, которые не являются дробями, в вид, где можно применить правило Лопиталя? |
| 09 | [Разбор ошибок ① — вычислительные ошибки](09_mistakes_calc.ru.html) | Дебаты «за и против» | Какая самая частая причина ошибок в вычислениях при применении правила Лопиталя и какой привычкой их можно избежать? |
| 10 | [Разбор ошибок ② — нарушение условий](10_mistakes_conditions.ru.html) | Дискуссия 1 на 1 | Даже если проверили 0/0 и соблюли процедуру, почему правило Лопиталя иногда выдаёт неверный результат? |
| 11 | [История и ИИ — от письма Бернулли до компьютеров](11_history_ai.ru.html) | Доклад + вопросы | Почему правило называется именем Лопиталя? И как компьютер и ИИ работают со значением «при приближении»? |
| 12 | [Итоги — финальный квиз и защита проекта](12_final_review.ru.html) | Квиз + защита проекта | Получив незнакомую задачу на предел, в каком порядке стоит рассуждать, чтобы правильно применить правило Лопиталя и не ошибиться? |
| Последняя глава | [Практический полигон](practice/index.ru.html) | Симулятор | Что будет, если управлять заводом измерения скорости дронов, банком сложных процентов и центром проверки ИИ, работая со значением «при приближении» на практике? |

Базовый курс: 01–07, 09, 11, 12 → практический полигон · Углублённый: 08, 10 (три шага в каждой главе свёрнуты)

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешние запросы только для шрифтов, хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, квизы и битвы (`lab.js`), рисунки-опыты (`widgets.js` ← `assets/src/w1.js, w2.js`), практический полигон (`practice.js`), рисунки персонажей (`sprites.js`), индекс знаний и пакет (`js/kgx.js`)
- `content/` — данные контента по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`)
- `tools/make_covers.py` — пиксель-арт обложки-заменители, `tools/check_pages.py` — проверка в headless Chrome (390·1280 px, ошибки консоли, пустые рисунки персонажей, битвы)
- `img/source/` — исходные инфографики (предоставлены пользователем), `img/cover/`·`img/og/` — обложки и превью для публикации
- `docs/IMG_specs.md` — статус обложек, `docs/COVER_PROMPTS_lhopital_pixel.md` — промпты для рисунков (14 обложек + 12 иллюстраций), `docs/WORK_NOTES.md` — карточки фактов, исправления исходного материала, проверки расчётов и журнал верификации, `docs/PERSONA_REVIEW.md` — результаты проверки персонажей
- `cover_manifest.json` — файл связи для статуса обложек и онтологии

Автор · Ан Сансун (https://adminmrobo.github.io/who_am_i/who_am_i.html) · генеральный директор M-Robo

---

<a id="vi"></a>

# Lớp L'Hôpital — Bài giảng làm rõ bản chất của 0/0

Đây là loạt bài giải thích trong phòng nghiên cứu về **định lý L'Hôpital**, được viết để cả những học viên còn chưa rõ về đạo hàm vẫn có thể theo kịp. Dựa trên infographic «L'Hôpital's Rule» của matharium và bài tổng hợp các ví dụ dùng sai quy tắc L'Hôpital, nội dung được chia thành 12 chương theo thứ tự: giới hạn → 0/0 → độ dốc và đạo hàm → xấp xỉ tiếp tuyến → định lý L'Hôpital → lặp, ∞/∞ và biến đổi → hai sổ lỗi → lịch sử và AI. Mỗi chương dùng một hình thức lớp học khác nhau (tranh luận 1:1, bài tập nhóm, đấu tính toán, thuyết trình, nhập vai, tranh luận đúng sai, kiểm tra ngắn, v.v.).

- Giảng viên: Tiến sĩ · Trợ giảng: Nhà nghiên cứu Ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, Bí mật X1·X2·X3
- Nhóm 1 «nhóm tử số» Sia·Haru·X1 / Nhóm 2 «nhóm mẫu số» Moa·X2·X3 (vì L'Hôpital lấy đạo hàm riêng tử và mẫu)

**Xem ngay:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html (mở khi bật GitHub Pages)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là một ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản dịch tương ứng. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp học | Câu hỏi cốt lõi |
|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | Làm sao tìm được giá trị thật của biểu thức trông như 0 ÷ 0? Và phương pháp đó khi nào thì sai? |
| 01 | [Giới hạn — tiến lại gần và tiến tới cùng một giá trị](01_limits.vi.html) | Bài giảng mở đầu + kiểm tra ngắn | Không cần thay x = 2 vào, chỉ cần tiến dần tới 2, liệu có biết giá trị của biểu thức sẽ đi về đâu không? |
| 02 | [Bài toán 0/0 — dạng không xác định](02_zero_over_zero.vi.html) | Tranh luận 1:1 | Vì sao giới hạn của biểu thức mà cả tử lẫn mẫu đều tiến về 0 không được xác định duy nhất? |
| 03 | [Nhìn lại độ dốc và đạo hàm](03_slope_derivative.vi.html) | Bài tập nhóm | Độ dốc tại «một điểm» trên đường cong — nếu chỉ có một điểm thì đo bằng cách nào? |
| 04 | [Phóng to thì thành đường thẳng — tiếp tuyến và tỉ số hai hàm số](04_tangent_ratio.vi.html) | Buổi thuyết trình | Khi hai hàm cùng bằng 0 tại một điểm, vì sao tỉ lệ giá trị gần đó lại bằng “tỉ lệ độ dốc”? |
| 05 | [Định lý L'Hôpital — lấy đạo hàm riêng tử và mẫu](05_lhopital_rule.vi.html) | Đấu tính toán | Khi nào thì có thể tính giới hạn của biểu thức dạng 0/0 hoặc ∞/∞ bằng cách đạo hàm riêng tử và mẫu? |
| 06 | [Lấy đạo hàm thêm lần nữa — lặp và dừng](06_repeat_and_stop.vi.html) | Tranh luận nhóm | Đã đạo hàm theo L'Hôpital mà vẫn 0/0 thì làm sao? Và khi nào thì nên dừng? |
| 07 | [Cuộc đua vô cực — ∞/∞ và tốc độ tăng trưởng](07_infinity_race.vi.html) | Đấu tính toán | Khi cả tử và mẫu đều tăng vô hạn, tỉ số của chúng sẽ đi về đâu? L'Hôpital có dùng được ở đây không? |
| 08 | [Biến đổi để dùng — 0·∞, 1^∞, ∞−∞](08_other_forms.vi.html) | Lớp nhập vai | Những dạng vô định không phải phân số như 0 × ∞ hay 1^∞ sẽ được biến đổi thế nào để áp dụng được L'Hôpital? |
| 09 | [Sổ lỗi ① — lỗi tính toán](09_mistakes_calc.vi.html) | Tranh luận đúng sai | Nguyên nhân phổ biến nhất khiến phép tính L'Hôpital sai là gì, và có thể phòng tránh bằng thói quen nào? |
| 10 | [Sổ lỗi ② — vi phạm điều kiện](10_mistakes_conditions.vi.html) | Tranh luận 1:1 | Dù đã kiểm tra 0/0 và làm đúng quy trình, vì sao L'Hôpital vẫn có thể cho kết luận sai? |
| 11 | [Lịch sử và AI — từ lá thư của Bernoulli đến máy tính](11_history_ai.vi.html) | Thuyết trình + hỏi đáp | Vì sao quy tắc này mang tên L'Hôpital? Và máy tính với AI xử lý "giá trị khi tiến gần" như thế nào? |
| 12 | [Tổng hợp — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](12_final_review.vi.html) | Kiểm tra ngắn + thuyết trình tốt nghiệp | Khi gặp một bài toán giới hạn lạ, nên suy nghĩ theo thứ tự nào để dùng L'Hôpital đúng và không sai? |
| Chương cuối | [Phòng luyện tập thực hành](practice/index.vi.html) | Mô phỏng | Nếu vận hành xưởng đo tốc độ drone, ngân hàng lãi kép và phòng chấm điểm AI để trực tiếp xử lý «giá trị khi tiến gần» thì sao? |

Lộ trình cơ bản: 01~07, 09, 11, 12 → phòng luyện tập thực hành · Nâng cao: 08, 10 (3 bước trong mỗi chương được gấp lại)

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đấu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1.js, w2.js`), phòng luyện tập (`practice.js`), tranh nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script lắp ráp (`python3 tools/build.py`)
- `tools/make_covers.py` — ảnh bìa pixel art thay thế, `tools/check_pages.py` — kiểm tra bằng Chrome không giao diện (390·1280px, lỗi console, tranh nhân vật trống, đấu)
- `img/source/` — infographic gốc (do người dùng cung cấp), `img/cover/`·`img/og/` — ảnh bìa và ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — hiện trạng ảnh bìa, `docs/COVER_PROMPTS_lhopital_pixel.md` — prompt vẽ cho Genspark (14 ảnh bìa + 12 hình minh họa), `docs/WORK_NOTES.md` — thẻ sự kiện·sửa tài liệu gốc·kiểm tra lại·ghi chép xác minh, `docs/PERSONA_REVIEW.md` — kết quả kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết cho bảng theo dõi ảnh bìa và ontology

Biên soạn · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · Giám đốc điều hành M-Robo

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# L'Hôpital darsxonasi — 0/0 sirini ochadigan dars

Hosila hali chalkash bo'lgan talabalar ham tushunishi uchun tayyorlangan **L'Hôpital teoremasi** bo'yicha ilmiy-tadqiqot seriyasi. matharium «L'Hôpital's Rule» infografikasi va L'Hôpital qoidasini noto'g'ri qo'llash bo'yicha matn asosida: limit → 0/0 → og'ish va hosila → urinma yaqinlashishi → L'Hôpital teoremasi → takrorlash, ∞/∞ va shaklni o'zgartirish → ikkita xatolar daftari → tarix va AI tartibida 12 bobga bo'lingan. Har bobda boshqacha dars shakli (1:1 munozara, guruh topshirig'i, hisoblash bellashuvi, taqdimot darsi, rolli o'yin, ha/yo'q munozarasi, viktorina va boshqalar) ishlatilgan.

- Doktor: Doktor · Yordamchilar: Meva pashshasi tadqiqotchisi, AbaBot · Talabalar: stajyor Sia, stajyor Moa, yordamchi Haru, nomalum X1·X2·X3
- 1-guruh «surat guruhi»: Sia·Haru·X1 / 2-guruh «maxraj guruhi»: Moa·X2·X3 (L'Hôpital surat va maxrajni alohida differensiallaydi)

**Bevosita ko'rish:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriyani koreys tilidagi asl nusxada va 6 ta tarjimada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys tilidagi sahifaga birinchi marta kirsangiz va brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi sahifaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shilsa, o'sha tilda darhol ochiladi.
- Tarjima fayllari `nom.til_kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita ko'rish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Asosiy savol |
|---|---|---|---|
| 00 | [Oriyentatsiya](index.uz.html) | Oriyentatsiya | 0 ÷ 0 ko'rinishidagi ifodaning haqiqiy qiymatini qanday topamiz? Va bu usul qachon xato beradi? |
| 01 | [Limit — yaqinlashish va tenglashish](01_limits.uz.html) | Birinchi ma'ruza + test | x ni 2 ga «qo'ymasdan» yaqinlashtirsangiz ham, ifodaning qiymati qayerga intilishini bilish mumkinmi? |
| 02 | [0/0 topishmog'i — aniqlanmagan ko'rinish](02_zero_over_zero.uz.html) | 1:1 munozara | Surat ham, maxraj ham 0 ga intilsa, ifodaning limiti nega yagona bo'lib chiqmaydi? |
| 03 | [Og'ish va hosilani qayta tushunish](03_slope_derivative.uz.html) | Guruh topshirig'i | Egri chiziqdagi «bitta nuqta»da og'ishni, nuqta yagona bo'lsa, qanday o'lchash mumkin? |
| 04 | [Kattalashtirsang — to'g'ri chiziq: urinma va ikki funksiya nisbati](04_tangent_ratio.uz.html) | Taqdimot darsi | Ikki funksiya bir nuqtada bir vaqtda 0 bo'lganda, o'sha yaqinda ularning qiymatlari nisbati nega «og'ishlar nisbati»ga teng bo'ladi? |
| 05 | [L'Hôpital teoremasi — surat va maxrajni alohida differensiallash](05_lhopital_rule.uz.html) | Hisoblash bellashuvi | 0/0 yoki ∞/∞ ko'rinishdagi limitni surat va maxrajni alohida differensiallab hisoblash qachon mumkin? |
| 06 | [Yana bir marta differensiallash — takrorlash va to'xtash](06_repeat_and_stop.uz.html) | Guruh munozarasi | L'Hôpital bilan differensiallagandan keyin ham yana 0/0 chiqsa nima qilamiz? Qachon to'xtash kerak? |
| 07 | [Cheksizlik poygasi — ∞/∞ va o'sish tezligi](07_infinity_race.uz.html) | Hisoblash bellashuvi | Surat va maxraj ikkalasi cheksiz ortganda, ularning nisbati qayerga boradi? Bu yerda ham L'Hôpital ishlaydimi? |
| 08 | [Shaklini o'zgartirib yozish — 0·∞, 1^∞, ∞−∞](08_other_forms.uz.html) | Rolli o'yin darsi | 0 × ∞ yoki 1^∞ kabi kasr bo'lmagan aniqlanmagan ko'rinishlarni L'Hôpital qo'llanadigan shaklga qanday keltirish mumkin? |
| 09 | [Xatolar daftari ① — hisoblash xatolari](09_mistakes_calc.uz.html) | Ha/yo'q munozarasi | L'Hôpital hisobida eng ko'p uchraydigan xato sabablari qanday va ularni qanday odat bilan oldini olish mumkin? |
| 10 | [Xatolar daftari ② — shartlar buzilishi](10_mistakes_conditions.uz.html) | 1:1 munozara | 0/0 ekanini tekshirib, qadamlarni ham to'g'ri bajarsangiz ham, L'Hôpital nega noto'g'ri natija berishi mumkin? |
| 11 | [Tarix va AI — Bernulli xatidan kompyuterigacha](11_history_ai.uz.html) | Taqdimot + savol-javob | Bu qoida nega L'Hôpital nomi bilan ataladi? Kompyuter va AI «yaqinlashgandagi qiymat»ni qanday hal qiladi? |
| 12 | [Yakun — yakuniy test va bitiruv taqdimoti](12_final_review.uz.html) | Test + bitiruv taqdimoti | Ilgari ko'rilmagan limit masalasi berilganda, L'Hôpital'ni to'g'ri va xatosiz qo'llash uchun qanday tartibda fikrlash kerak? |
| Oxirgi bob | [Amaliy mashg'ulot xonasi](practice/index.uz.html) | Simulyator | Dron tezlik o'lchagich zavodi, murakkab foiz banki va AI baholash xonasini boshqarib, «yaqinlashgandagi qiymat»ni bevosita hal qilsak? |

Asosiy kurs: 01–07, 09, 11, 12 → amaliy mashg'ulot xonasi · Chuqur kurs: 08, 10 (har bobdagi 3-bosqich yig'ilgan holda)

## Tuzilma

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan yuklanadi, brauzer xotirasidan foydalanilmaydi)
- `assets/` — umumiy uslub (`lab.css`), personajlar, atamalar, viktorina va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1.js, w2.js`), amaliy mashg'ulot xonasi (`practice.js`), personaj rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar mazmuni ma'lumotlari, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`)
- `tools/make_covers.py` — piksel-art muqova zaxirasi, `tools/check_pages.py` — headless Chrome tekshiruvi (390·1280px, konsol xatolari, bo'sh personaj rasmlari, bellashuv)
- `img/source/` — asl infografika (foydalanuvchi taqdim etgan), `img/cover/`·`img/og/` — muqovalar va ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqovalar holati, `docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark uchun rasm so'rovlari (muqova 14 + tushuntirish rasmi 12), `docs/WORK_NOTES.md` — faktlar kartasi, asl manbani tuzatish, tekshiruv va sinov yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi natijalari
- `cover_manifest.json` — muqovalar va onto-holat jadvali uchun bog'lovchi fayl

Muallif · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · M-Robo kompaniyasi rahbari

---

<a id="en"></a>

# L'Hôpital Class — The lesson that uncovers what 0/0 really is

This is a research-lab explainer series on **L'Hôpital's Rule**, written so that students who find differentiation confusing can still follow. Based on matharium's "L'Hôpital's Rule" infographic and a summary article on L'Hôpital misuse cases, it is split into 12 chapters in this order: limits → 0/0 → slopes and derivatives → tangent approximation → L'Hôpital's Rule → repetition, ∞/∞, and rewriting → two mistake-note volumes → history and AI. Each chapter uses a different class format (1:1 debate, group project, calculation battle, presentation class, role-play, pro/con debate, pop quiz, etc.).

- Teacher: the Doctor · TAs: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, secret X1·X2·X3
- Team 1 "Numerator team": Sia·Haru·X1 / Team 2 "Denominator team": Moa·X2·X3 (because L'Hôpital differentiates numerator and denominator separately)

**View it now:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Automatic switching: on your first visit to a Korean page, if your browser language is a supported one, you are moved to that language edition. If you open a translated URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open directly in that language.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View it now |
|---|---|---|
| 한국어 | `index.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Core question |
|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | How can we find the true value of an expression that looks like 0 ÷ 0? And when does that method fail? |
| 01 | [Limits — getting close and becoming equal](01_limits.en.html) | First lecture + pop quiz | Without plugging in x = 2, can you still tell where the value of the expression is heading as x approaches 2? |
| 02 | [The 0/0 puzzle — an undetermined form](02_zero_over_zero.en.html) | 1:1 debate | Why can't the limit of an expression where both numerator and denominator head to 0 be determined uniquely? |
| 03 | [Rethinking slopes and derivatives](03_slope_derivative.en.html) | Group project | How can we measure the slope at a single point on a curve, when there's only one point? |
| 04 | [Zoom in and it's a straight line — tangents and the ratio of two functions](04_tangent_ratio.en.html) | Presentation class | When two functions both reach 0 at the same point, why does their ratio near that point equal the ratio of their slopes? |
| 05 | [L'Hôpital's Rule — differentiate top and bottom separately](05_lhopital_rule.en.html) | Calculation battle | When is it valid to find the limit of a 0/0 or ∞/∞ expression by differentiating numerator and denominator separately? |
| 06 | [Differentiate once more — repetition and stopping](06_repeat_and_stop.en.html) | Group discussion | What if you apply L'Hôpital and still get 0/0? And when should you stop? |
| 07 | [The infinity race — ∞/∞ and growth speeds](07_infinity_race.en.html) | Calculation battle | When both the numerator and denominator grow endlessly, where does their ratio go? Can L'Hôpital be used here too? |
| 08 | [Rewrite to fit — 0·∞, 1^∞, ∞−∞](08_other_forms.en.html) | Role-play class | How can indeterminate forms that aren't fractions, like 0 × ∞ or 1^∞, be turned into a form where L'Hôpital can be used? |
| 09 | [Mistake notes ① — calculation slips](09_mistakes_calc.en.html) | Pro/con debate | Why does L'Hôpital's rule go wrong most often in calculations, and what habit prevents it? |
| 10 | [Mistake notes ② — violated conditions](10_mistakes_conditions.en.html) | 1:1 debate | Even when you've confirmed 0/0 and followed the procedure, why does L'Hôpital sometimes give a wrong conclusion? |
| 11 | [History and AI — from Bernoulli's letter to computers](11_history_ai.en.html) | Presentation + Q&A | Why is this rule named after L'Hôpital? And how do computers and AI handle the "value when approaching"? |
| 12 | [Synthesis — the final quiz and graduation presentation](12_final_review.en.html) | Pop quiz + graduation presentation | When handed an unfamiliar limit problem, what order of thinking lets you apply L'Hôpital correctly without mistakes? |
| Final chapter | [Practice workshop](practice/index.en.html) | Simulator | Run a drone speedometer factory, a compound interest bank, and an AI grading room, and work directly with "the value when approaching"? |

Basic track: 01–07, 09, 11, 12 → practice workshop · Advanced: 08, 10 (the 3-step sections in each chapter are collapsed)

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, glossary, quizzes, and battles (`lab.js`), picture experiments (`widgets.js` ← `assets/src/w1.js, w2.js`), practice workshop (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`)
- `tools/make_covers.py` — pixel-art replacement covers; `tools/check_pages.py` — headless Chrome checks (390 and 1280px, console errors, empty character art, battles)
- `img/source/` — source infographic (supplied by the user); `img/cover/` and `img/og/` — covers and share previews
- `docs/IMG_specs.md` — cover status; `docs/COVER_PROMPTS_lhopital_pixel.md` — image prompts for Genspark (14 covers + 12 explanatory images); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and verification records; `docs/PERSONA_REVIEW.md` — persona review results
- `cover_manifest.json` — link file for the cover and ontology status board

Written by Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · CEO, M-Robo Inc.

---

<a id="zh"></a>

# 洛必达教室 — 揭开 0/0 真面目的课

这是为了让对微分仍感到困惑的学生也能跟上而制作的**洛必达法则**研究室讲解系列。以 matharium「L'Hôpital's Rule」信息图和洛必达误用案例整理文章为基础，按 极限 → 0/0 → 斜率与导数 → 切线近似 → 洛必达法则 → 重复、∞/∞与变形 → 两本错题本 → 历史与AI 的顺序分为12章。每章采用不同的授课形式（1对1讨论、小组作业、计算对决、展示课、角色扮演、正反方辩论、小测验等）。

- 教授：博士 · 助教：果蝇研究员、算盘宝 · 学员：实习生西娅、实习生茉雅、助手小Haru、未公开 X1·X2·X3
- 第1组「分子组」西娅·小Haru·X1 / 第2组「分母组」茉雅·X2·X3（因为洛必达法则是分别对分子和分母求导的）

**直接查看：** https://adminmrobo.github.io/adminmrobo-lhopital_lab/（开启 GitHub Pages 后即可访问）

## 语言

本系列有韩语原版和6种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文网址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 章 | 标题 | 授课形式 | 核心问题 |
|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | 看起来像 0 ÷ 0 的式子，真正的值该怎么求？而这个方法又在什么时候会出错？ |
| 01 | [极限 — 无限接近与最终相等](01_limits.zh.html) | 开场讲解 + 小测验 | 不把x代入2，只让它不断靠近，能知道式子的值会趋向哪里吗？ |
| 02 | [0/0之谜 — 不确定的形式](02_zero_over_zero.zh.html) | 1对1讨论 | 分子和分母都趋向 0 的式子，为什么极限不能唯一确定？ |
| 03 | [重新理解斜率与导数](03_slope_derivative.zh.html) | 小组作业 | 曲线上“一个点”的斜率，只有一个点，怎么测量？ |
| 04 | [放大即为直线 — 切线与两个函数之比](04_tangent_ratio.zh.html) | 展示课 | 两个函数在同一点同时为0时，它们附近两个值之比为什么会等于“斜率之比”？ |
| 05 | [洛必达法则 — 分子分母分别求导](05_lhopital_rule.zh.html) | 计算对决 | 对于 0/0 或 ∞/∞ 形式的极限,什么时候可以分别对分子和分母求导再求极限? |
| 06 | [再求一次导 — 重复与停止](06_repeat_and_stop.zh.html) | 小组讨论 | 用洛必达求导后仍是0/0，该怎么办？什么时候该停止？ |
| 07 | [无穷大竞赛 — ∞/∞与增长速度](07_infinity_race.zh.html) | 计算对决 | 分子与分母都无限增大时，它们的比会趋向何处？洛必达在这里也能用吗？ |
| 08 | [变形后使用 — 0·∞、1^∞、∞−∞](08_other_forms.zh.html) | 角色扮演课 | 像0 × ∞或1^∞这样不是分数的不定式，怎样变形成能用洛必达的形式？ |
| 09 | [错题本① — 计算失误型](09_mistakes_calc.zh.html) | 正反方辩论 | 洛必达计算出错最常见的原因是什么？用什么习惯可以避免？ |
| 10 | [错题本② — 违反条件型](10_mistakes_conditions.zh.html) | 1对1讨论 | 0/0 也确认了，步骤也遵守了，洛必达为什么还会得出荒谬的结论？ |
| 11 | [历史与AI — 从伯努利的信到计算机](11_history_ai.zh.html) | 展示 + 问答 | 这条法则为什么以洛必达之名流传？而电脑和 AI 又如何处理「逼近时的值」？ |
| 12 | [综合 — 期末小测验与毕业报告](12_final_review.zh.html) | 小测验 + 毕业报告 | 遇到从未见过的极限题时，按怎样的顺序思考，才能正确使用洛必达法则而不出错？ |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | 经营无人机测速工厂、复利银行、AI评分室，亲手处理「趋近时的值」会怎样？ |

基础路线：01~07、09、11、12 → 实战练习场 · 进阶：08、10（每章的3个步骤均已折叠）

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 共用样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图像实验（`widgets.js` ← `assets/src/w1.js, w2.js`）、实战练习场（`practice.js`）、角色图（`sprites.js`）、知识索引·打包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`）
- `tools/make_covers.py` — 像素风替代封面，`tools/check_pages.py` — 无头Chrome检查（390·1280px、控制台错误、空角色图、对决）
- `img/source/` — 原始信息图（用户提供），`img/cover/`·`img/og/` — 封面与分享预览图
- `docs/IMG_specs.md` — 封面现状，`docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark 用图提示词（封面14 + 说明图12），`docs/WORK_NOTES.md` — 事实卡、原始资料修正、验算与验证记录，`docs/PERSONA_REVIEW.md` — 角色检查结果
- `cover_manifest.json` — 连接封面与本体现状看板的文件

撰文 · 安相善（https://adminmrobo.github.io/who_am_i/who_am_i.html）· M-Robo 公司 CEO

---

<a id="ja"></a>

# ロピタル教室 — 0/0の正体を明かす授業

微分がまだ混乱しやすい学生にもついてこられるように作った、**ロピタルの定理**の研究室解説シリーズです。matharium「L'Hôpital's Rule」インフォグラフィックとロピタルの誤用事例のまとめ記事を土台に、極限 → 0/0 → 傾きと微分 → 接線近似 → ロピタルの定理 → 繰り返し・∞/∞・作り替え → 間違いノート2冊 → 歴史とAI の順に12章へ分けました。各章は授業形式（1対1の討論、班ごとの課題、計算バトル、発表授業、ロールプレイ、賛否討論、小テストなど）を変えて進めます。

- 先生: 博士 · 助教: ショウジョウバエ研究員、アバボット · 受講生: インターンのシア、インターンのモア、助手のハル、未公開 X1・X2・X3
- 1班「分子班」シア・ハル・X1 / 2班「分母班」モア・X2・X3（ロピタルは分子と分母を別々に微分するからです）

**すぐ見る:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html （GitHub Pagesを有効にすると開けます）

## 言語

このシリーズは韓国語の原本と、外国語版6つで読めます。

- 選び方: 画面最上部のメニューにある🌐言語選択の箱、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版に移動します。翻訳版のURLから入った場合はそのまま開きます。
- URLの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形式です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 章 | タイトル | 授業形式 | 中心の問い |
|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | 0 ÷ 0のように見える式の本当の値は、どうやって求めるのだろうか？ そして、その方法はいつ間違えるのだろうか？ |
| 01 | [極限 — 近づくことと等しくなること](01_limits.ja.html) | 最初の講義 + 小テスト | xを2に「入れずに」近づけるだけで、式の値がどこへ向かうかわかるだろうか？ |
| 02 | [0/0のなぞ — 決まらない形](02_zero_over_zero.ja.html) | 1対1の討論 | 分子も0、分母も0へ向かう式の極限は、なぜ一つに決まらないのか？ |
| 03 | [傾きと微分を組み直す](03_slope_derivative.ja.html) | 班ごとの課題 | 曲線上の「一点」での傾きは、点が一つしかないのにどうやって測れるのか？ |
| 04 | [拡大すると直線 — 接線と2つの関数の比](04_tangent_ratio.ja.html) | 発表授業 | 二つの関数が同じ点で同時に 0 になるとき、その近くで二つの値の比はなぜ「傾きの比」と同じになるのか？ |
| 05 | [ロピタルの定理 — 上と下を別々に微分する](05_lhopital_rule.ja.html) | 計算バトル | 0/0や∞/∞の式の極限を、分子と分母を別々に微分して求めてよいのはいつだろうか？ |
| 06 | [もう一度微分 — 繰り返しと止めどき](06_repeat_and_stop.ja.html) | 班ごとの討論 | ロピタルで微分したのに、まだ0/0になったらどうする？ そしていつ止めるべきだろうか？ |
| 07 | [無限大の競争 — ∞/∞と伸びる速さ](07_infinity_race.ja.html) | 計算バトル | 分子と分母がともに果てしなく大きくなるとき、その比はどこへ向かうのか？ ロピタルはここでも使えるのか？ |
| 08 | [作り替えて書く — 0·∞, 1^∞, ∞−∞](08_other_forms.ja.html) | ロールプレイ授業 | 0 × ∞ や 1^∞ のように分数ではない不定形は、どうすればロピタルを使える形に変えられるか？ |
| 09 | [間違いノート① — 計算ミス型](09_mistakes_calc.ja.html) | 賛否討論 | ロピタルの計算が間違う最もよくある理由は何で、どんな習慣で防げるだろうか？ |
| 10 | [間違いノート② — 条件違反型](10_mistakes_conditions.ja.html) | 1対1の討論 | 0/0も確認し、手順も守ったのに、ロピタルが間違った結論を出すのはなぜ起きるのか？ |
| 11 | [歴史とAI — ベルヌーイの手紙からコンピュータまで](11_history_ai.ja.html) | 発表 + 質疑応答 | このルールはなぜロピタルの名前で呼ばれるのか? そして、コンピュータと AI は「近づいていく先の値」をどう扱うのか? |
| 12 | [総合 — 期末の小テストと卒業発表](12_final_review.ja.html) | 小テスト + 卒業発表 | 初めて見る極限の問題を受けたとき、どんな順序で考えれば、ロピタルを正しく使え、間違えずに済むでしょうか? |
| 最後の章 | [実践演習場](practice/index.ja.html) | シミュレーター | ドローン速度計工場 · 複利銀行 · AI採点室を運営しながら「近づくときの値」を直接扱うと？ |

基本コース: 01〜07, 09, 11, 12 → 実践演習場 · 応用: 08, 10（各章の3ステップは折りたたんであります）

## 構成

- `index.html`, `NN_*.html`, `practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザの保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1.js, w2.js`）、実践演習場（`practice.js`）、キャラクター画像（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）
- `tools/make_covers.py` — ピクセルアート代替の表紙、`tools/check_pages.py` — ヘッドレスChromeによる点検（390・1280px、コンソールエラー、空のキャラクター画像、対決）
- `img/source/` — 原資料のインフォグラフィック（ユーザー提供）、`img/cover/`・`img/og/` — 表紙と共有プレビュー
- `docs/IMG_specs.md` — 表紙の現状、`docs/COVER_PROMPTS_lhopital_pixel.md` — ジェンスパーク用の画像プロンプト（表紙14 + 説明画像12）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・検証の記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査の結果
- `cover_manifest.json` — 表紙・オントロジー現況ボードの接続ファイル

文 · アン・サンソン (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (株)M-Robo 代表

---

<a id="uz"></a>

# L'Hôpital darsxonasi — 0/0 sirini ochadigan dars

Hosila hali chalkash bo'lgan talabalar ham tushunishi uchun tayyorlangan **L'Hôpital teoremasi** bo'yicha ilmiy-tadqiqot seriyasi. matharium «L'Hôpital's Rule» infografikasi va L'Hôpital qoidasini noto'g'ri qo'llash bo'yicha matn asosida: limit → 0/0 → og'ish va hosila → urinma yaqinlashishi → L'Hôpital teoremasi → takrorlash, ∞/∞ va shaklni o'zgartirish → ikkita xatolar daftari → tarix va AI tartibida 12 bobga bo'lingan. Har bobda boshqacha dars shakli (1:1 munozara, guruh topshirig'i, hisoblash bellashuvi, taqdimot darsi, rolli o'yin, ha/yo'q munozarasi, viktorina va boshqalar) ishlatilgan.

- Doktor: Doktor · Yordamchilar: Meva pashshasi tadqiqotchisi, AbaBot · Talabalar: stajyor Sia, stajyor Moa, yordamchi Haru, nomalum X1·X2·X3
- 1-guruh «surat guruhi»: Sia·Haru·X1 / 2-guruh «maxraj guruhi»: Moa·X2·X3 (L'Hôpital surat va maxrajni alohida differensiallaydi)

**Bevosita ko'rish:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriyani koreys tilidagi asl nusxada va 6 ta tarjimada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys tilidagi sahifaga birinchi marta kirsangiz va brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi sahifaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shilsa, o'sha tilda darhol ochiladi.
- Tarjima fayllari `nom.til_kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita ko'rish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Asosiy savol |
|---|---|---|---|
| 00 | [Oriyentatsiya](index.uz.html) | Oriyentatsiya | 0 ÷ 0 ko'rinishidagi ifodaning haqiqiy qiymatini qanday topamiz? Va bu usul qachon xato beradi? |
| 01 | [Limit — yaqinlashish va tenglashish](01_limits.uz.html) | Birinchi ma'ruza + test | x ni 2 ga «qo'ymasdan» yaqinlashtirsangiz ham, ifodaning qiymati qayerga intilishini bilish mumkinmi? |
| 02 | [0/0 topishmog'i — aniqlanmagan ko'rinish](02_zero_over_zero.uz.html) | 1:1 munozara | Surat ham, maxraj ham 0 ga intilsa, ifodaning limiti nega yagona bo'lib chiqmaydi? |
| 03 | [Og'ish va hosilani qayta tushunish](03_slope_derivative.uz.html) | Guruh topshirig'i | Egri chiziqdagi «bitta nuqta»da og'ishni, nuqta yagona bo'lsa, qanday o'lchash mumkin? |
| 04 | [Kattalashtirsang — to'g'ri chiziq: urinma va ikki funksiya nisbati](04_tangent_ratio.uz.html) | Taqdimot darsi | Ikki funksiya bir nuqtada bir vaqtda 0 bo'lganda, o'sha yaqinda ularning qiymatlari nisbati nega «og'ishlar nisbati»ga teng bo'ladi? |
| 05 | [L'Hôpital teoremasi — surat va maxrajni alohida differensiallash](05_lhopital_rule.uz.html) | Hisoblash bellashuvi | 0/0 yoki ∞/∞ ko'rinishdagi limitni surat va maxrajni alohida differensiallab hisoblash qachon mumkin? |
| 06 | [Yana bir marta differensiallash — takrorlash va to'xtash](06_repeat_and_stop.uz.html) | Guruh munozarasi | L'Hôpital bilan differensiallagandan keyin ham yana 0/0 chiqsa nima qilamiz? Qachon to'xtash kerak? |
| 07 | [Cheksizlik poygasi — ∞/∞ va o'sish tezligi](07_infinity_race.uz.html) | Hisoblash bellashuvi | Surat va maxraj ikkalasi cheksiz ortganda, ularning nisbati qayerga boradi? Bu yerda ham L'Hôpital ishlaydimi? |
| 08 | [Shaklini o'zgartirib yozish — 0·∞, 1^∞, ∞−∞](08_other_forms.uz.html) | Rolli o'yin darsi | 0 × ∞ yoki 1^∞ kabi kasr bo'lmagan aniqlanmagan ko'rinishlarni L'Hôpital qo'llanadigan shaklga qanday keltirish mumkin? |
| 09 | [Xatolar daftari ① — hisoblash xatolari](09_mistakes_calc.uz.html) | Ha/yo'q munozarasi | L'Hôpital hisobida eng ko'p uchraydigan xato sabablari qanday va ularni qanday odat bilan oldini olish mumkin? |
| 10 | [Xatolar daftari ② — shartlar buzilishi](10_mistakes_conditions.uz.html) | 1:1 munozara | 0/0 ekanini tekshirib, qadamlarni ham to'g'ri bajarsangiz ham, L'Hôpital nega noto'g'ri natija berishi mumkin? |
| 11 | [Tarix va AI — Bernulli xatidan kompyuterigacha](11_history_ai.uz.html) | Taqdimot + savol-javob | Bu qoida nega L'Hôpital nomi bilan ataladi? Kompyuter va AI «yaqinlashgandagi qiymat»ni qanday hal qiladi? |
| 12 | [Yakun — yakuniy test va bitiruv taqdimoti](12_final_review.uz.html) | Test + bitiruv taqdimoti | Ilgari ko'rilmagan limit masalasi berilganda, L'Hôpital'ni to'g'ri va xatosiz qo'llash uchun qanday tartibda fikrlash kerak? |
| Oxirgi bob | [Amaliy mashg'ulot xonasi](practice/index.uz.html) | Simulyator | Dron tezlik o'lchagich zavodi, murakkab foiz banki va AI baholash xonasini boshqarib, «yaqinlashgandagi qiymat»ni bevosita hal qilsak? |

Asosiy kurs: 01–07, 09, 11, 12 → amaliy mashg'ulot xonasi · Chuqur kurs: 08, 10 (har bobdagi 3-bosqich yig'ilgan holda)

## Tuzilma

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan yuklanadi, brauzer xotirasidan foydalanilmaydi)
- `assets/` — umumiy uslub (`lab.css`), personajlar, atamalar, viktorina va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1.js, w2.js`), amaliy mashg'ulot xonasi (`practice.js`), personaj rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar mazmuni ma'lumotlari, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`)
- `tools/make_covers.py` — piksel-art muqova zaxirasi, `tools/check_pages.py` — headless Chrome tekshiruvi (390·1280px, konsol xatolari, bo'sh personaj rasmlari, bellashuv)
- `img/source/` — asl infografika (foydalanuvchi taqdim etgan), `img/cover/`·`img/og/` — muqovalar va ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqovalar holati, `docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark uchun rasm so'rovlari (muqova 14 + tushuntirish rasmi 12), `docs/WORK_NOTES.md` — faktlar kartasi, asl manbani tuzatish, tekshiruv va sinov yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi natijalari
- `cover_manifest.json` — muqovalar va onto-holat jadvali uchun bog'lovchi fayl

Muallif · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · M-Robo kompaniyasi rahbari

---

<a id="ru"></a>

# Кабинет Лопиталя — урок о сущности 0/0

Серия исследовательских разборов **правила Лопиталя**, рассчитанная даже на тех, кому производная пока непонятна. Основана на инфографике matharium «L'Hôpital's Rule» и статье о типичных ошибках применения правила Лопиталя. Разделена на 12 глав: пределы → 0/0 → наклон и производная → касательная и приближение → правило Лопиталя → повторение, ∞/∞ и преобразования → два разбора ошибок → история и ИИ. В каждой главе свой формат занятий (дискуссия 1 на 1, групповое задание, битва вычислений, доклад, ролевая игра, дебаты, квиз и др.).

- Доктор — учитель · Исследователь-дрозофила, АбаБот — ассистенты · Студенты: стажёры Сия и Моа, ассистент Хару, неизвестные X1·X2·X3
- 1 группа «числительная»: Сия, Хару, X1 / 2 группа «знаменательная»: Моа, X2, X3 (правило Лопиталя дифференцирует числитель и знаменатель отдельно)

**Открыть сразу:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Эта серия доступна на корейском языке (оригинал) и на шести иностранных языках.

- Как выбрать: в верхнем меню выберите окно 🌐 «Язык» или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, страница откроется сразу.
- Чтобы сразу открыть страницу на нужном языке, добавьте в конец адреса что-то вроде `?lang=en`.
- Файлы переводов имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятий | Ключевой вопрос |
|---|---|---|---|
| 00 | [Вводное занятие](index.ru.html) | Вводное занятие | Как найти истинное значение выражения, похожего на 0 ÷ 0? И когда этот способ даёт сбой? |
| 01 | [Пределы — приближение и совпадение](01_limits.ru.html) | Вводная лекция + короткий тест | Можно ли понять, к чему стремится значение выражения, если не подставлять x = 2, а только приближаться? |
| 02 | [Загадка 0/0 — неопределённый вид](02_zero_over_zero.ru.html) | Дискуссия 1 на 1 | Почему предел выражения, у которого и числитель, и знаменатель стремятся к нулю, не определяется однозначно? |
| 03 | [Наклон и производная заново](03_slope_derivative.ru.html) | Групповое задание | Как измерить наклон в «одной точке» кривой, если точка всего одна? |
| 04 | [Увеличиваем — прямая: касательная и отношение двух функций](04_tangent_ratio.ru.html) | Доклад | Если две функции одновременно обращаются в 0 в одной точке, почему отношение двух значений рядом с ней совпадает с «отношением наклонов»? |
| 05 | [Правило Лопиталя — дифференцируем числитель и знаменатель отдельно](05_lhopital_rule.ru.html) | Битва вычислений | Когда можно найти предел выражения вида 0/0 или ∞/∞, дифференцируя числитель и знаменатель по отдельности? |
| 06 | [Ещё одна производная — повторение и остановка](06_repeat_and_stop.ru.html) | Групповое обсуждение | Что делать, если после дифференцирования по Лопиталю снова получилось 0/0? И когда остановиться? |
| 07 | [Гонка бесконечностей — ∞/∞ и скорости роста](07_infinity_race.ru.html) | Битва вычислений | Что происходит, когда числитель и знаменатель оба бесконечно растут? Куда стремится отношение? Работает ли здесь Лопиталь? |
| 08 | [Преобразование к нужному виду — 0·∞, 1^∞, ∞−∞](08_other_forms.ru.html) | Ролевая игра | Как превратить неопределённости вроде 0 × ∞ или 1^∞, которые не являются дробями, в вид, где можно применить правило Лопиталя? |
| 09 | [Разбор ошибок ① — вычислительные ошибки](09_mistakes_calc.ru.html) | Дебаты «за и против» | Какая самая частая причина ошибок в вычислениях при применении правила Лопиталя и какой привычкой их можно избежать? |
| 10 | [Разбор ошибок ② — нарушение условий](10_mistakes_conditions.ru.html) | Дискуссия 1 на 1 | Даже если проверили 0/0 и соблюли процедуру, почему правило Лопиталя иногда выдаёт неверный результат? |
| 11 | [История и ИИ — от письма Бернулли до компьютеров](11_history_ai.ru.html) | Доклад + вопросы | Почему правило называется именем Лопиталя? И как компьютер и ИИ работают со значением «при приближении»? |
| 12 | [Итоги — финальный квиз и защита проекта](12_final_review.ru.html) | Квиз + защита проекта | Получив незнакомую задачу на предел, в каком порядке стоит рассуждать, чтобы правильно применить правило Лопиталя и не ошибиться? |
| Последняя глава | [Практический полигон](practice/index.ru.html) | Симулятор | Что будет, если управлять заводом измерения скорости дронов, банком сложных процентов и центром проверки ИИ, работая со значением «при приближении» на практике? |

Базовый курс: 01–07, 09, 11, 12 → практический полигон · Углублённый: 08, 10 (три шага в каждой главе свёрнуты)

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешние запросы только для шрифтов, хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, квизы и битвы (`lab.js`), рисунки-опыты (`widgets.js` ← `assets/src/w1.js, w2.js`), практический полигон (`practice.js`), рисунки персонажей (`sprites.js`), индекс знаний и пакет (`js/kgx.js`)
- `content/` — данные контента по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`)
- `tools/make_covers.py` — пиксель-арт обложки-заменители, `tools/check_pages.py` — проверка в headless Chrome (390·1280 px, ошибки консоли, пустые рисунки персонажей, битвы)
- `img/source/` — исходные инфографики (предоставлены пользователем), `img/cover/`·`img/og/` — обложки и превью для публикации
- `docs/IMG_specs.md` — статус обложек, `docs/COVER_PROMPTS_lhopital_pixel.md` — промпты для рисунков (14 обложек + 12 иллюстраций), `docs/WORK_NOTES.md` — карточки фактов, исправления исходного материала, проверки расчётов и журнал верификации, `docs/PERSONA_REVIEW.md` — результаты проверки персонажей
- `cover_manifest.json` — файл связи для статуса обложек и онтологии

Автор · Ан Сансун (https://adminmrobo.github.io/who_am_i/who_am_i.html) · генеральный директор M-Robo

---

<a id="vi"></a>

# Lớp L'Hôpital — Bài giảng làm rõ bản chất của 0/0

Đây là loạt bài giải thích trong phòng nghiên cứu về **định lý L'Hôpital**, được viết để cả những học viên còn chưa rõ về đạo hàm vẫn có thể theo kịp. Dựa trên infographic «L'Hôpital's Rule» của matharium và bài tổng hợp các ví dụ dùng sai quy tắc L'Hôpital, nội dung được chia thành 12 chương theo thứ tự: giới hạn → 0/0 → độ dốc và đạo hàm → xấp xỉ tiếp tuyến → định lý L'Hôpital → lặp, ∞/∞ và biến đổi → hai sổ lỗi → lịch sử và AI. Mỗi chương dùng một hình thức lớp học khác nhau (tranh luận 1:1, bài tập nhóm, đấu tính toán, thuyết trình, nhập vai, tranh luận đúng sai, kiểm tra ngắn, v.v.).

- Giảng viên: Tiến sĩ · Trợ giảng: Nhà nghiên cứu Ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, Bí mật X1·X2·X3
- Nhóm 1 «nhóm tử số» Sia·Haru·X1 / Nhóm 2 «nhóm mẫu số» Moa·X2·X3 (vì L'Hôpital lấy đạo hàm riêng tử và mẫu)

**Xem ngay:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html (mở khi bật GitHub Pages)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là một ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản dịch tương ứng. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp học | Câu hỏi cốt lõi |
|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | Làm sao tìm được giá trị thật của biểu thức trông như 0 ÷ 0? Và phương pháp đó khi nào thì sai? |
| 01 | [Giới hạn — tiến lại gần và tiến tới cùng một giá trị](01_limits.vi.html) | Bài giảng mở đầu + kiểm tra ngắn | Không cần thay x = 2 vào, chỉ cần tiến dần tới 2, liệu có biết giá trị của biểu thức sẽ đi về đâu không? |
| 02 | [Bài toán 0/0 — dạng không xác định](02_zero_over_zero.vi.html) | Tranh luận 1:1 | Vì sao giới hạn của biểu thức mà cả tử lẫn mẫu đều tiến về 0 không được xác định duy nhất? |
| 03 | [Nhìn lại độ dốc và đạo hàm](03_slope_derivative.vi.html) | Bài tập nhóm | Độ dốc tại «một điểm» trên đường cong — nếu chỉ có một điểm thì đo bằng cách nào? |
| 04 | [Phóng to thì thành đường thẳng — tiếp tuyến và tỉ số hai hàm số](04_tangent_ratio.vi.html) | Buổi thuyết trình | Khi hai hàm cùng bằng 0 tại một điểm, vì sao tỉ lệ giá trị gần đó lại bằng “tỉ lệ độ dốc”? |
| 05 | [Định lý L'Hôpital — lấy đạo hàm riêng tử và mẫu](05_lhopital_rule.vi.html) | Đấu tính toán | Khi nào thì có thể tính giới hạn của biểu thức dạng 0/0 hoặc ∞/∞ bằng cách đạo hàm riêng tử và mẫu? |
| 06 | [Lấy đạo hàm thêm lần nữa — lặp và dừng](06_repeat_and_stop.vi.html) | Tranh luận nhóm | Đã đạo hàm theo L'Hôpital mà vẫn 0/0 thì làm sao? Và khi nào thì nên dừng? |
| 07 | [Cuộc đua vô cực — ∞/∞ và tốc độ tăng trưởng](07_infinity_race.vi.html) | Đấu tính toán | Khi cả tử và mẫu đều tăng vô hạn, tỉ số của chúng sẽ đi về đâu? L'Hôpital có dùng được ở đây không? |
| 08 | [Biến đổi để dùng — 0·∞, 1^∞, ∞−∞](08_other_forms.vi.html) | Lớp nhập vai | Những dạng vô định không phải phân số như 0 × ∞ hay 1^∞ sẽ được biến đổi thế nào để áp dụng được L'Hôpital? |
| 09 | [Sổ lỗi ① — lỗi tính toán](09_mistakes_calc.vi.html) | Tranh luận đúng sai | Nguyên nhân phổ biến nhất khiến phép tính L'Hôpital sai là gì, và có thể phòng tránh bằng thói quen nào? |
| 10 | [Sổ lỗi ② — vi phạm điều kiện](10_mistakes_conditions.vi.html) | Tranh luận 1:1 | Dù đã kiểm tra 0/0 và làm đúng quy trình, vì sao L'Hôpital vẫn có thể cho kết luận sai? |
| 11 | [Lịch sử và AI — từ lá thư của Bernoulli đến máy tính](11_history_ai.vi.html) | Thuyết trình + hỏi đáp | Vì sao quy tắc này mang tên L'Hôpital? Và máy tính với AI xử lý "giá trị khi tiến gần" như thế nào? |
| 12 | [Tổng hợp — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](12_final_review.vi.html) | Kiểm tra ngắn + thuyết trình tốt nghiệp | Khi gặp một bài toán giới hạn lạ, nên suy nghĩ theo thứ tự nào để dùng L'Hôpital đúng và không sai? |
| Chương cuối | [Phòng luyện tập thực hành](practice/index.vi.html) | Mô phỏng | Nếu vận hành xưởng đo tốc độ drone, ngân hàng lãi kép và phòng chấm điểm AI để trực tiếp xử lý «giá trị khi tiến gần» thì sao? |

Lộ trình cơ bản: 01~07, 09, 11, 12 → phòng luyện tập thực hành · Nâng cao: 08, 10 (3 bước trong mỗi chương được gấp lại)

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đấu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1.js, w2.js`), phòng luyện tập (`practice.js`), tranh nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script lắp ráp (`python3 tools/build.py`)
- `tools/make_covers.py` — ảnh bìa pixel art thay thế, `tools/check_pages.py` — kiểm tra bằng Chrome không giao diện (390·1280px, lỗi console, tranh nhân vật trống, đấu)
- `img/source/` — infographic gốc (do người dùng cung cấp), `img/cover/`·`img/og/` — ảnh bìa và ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — hiện trạng ảnh bìa, `docs/COVER_PROMPTS_lhopital_pixel.md` — prompt vẽ cho Genspark (14 ảnh bìa + 12 hình minh họa), `docs/WORK_NOTES.md` — thẻ sự kiện·sửa tài liệu gốc·kiểm tra lại·ghi chép xác minh, `docs/PERSONA_REVIEW.md` — kết quả kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết cho bảng theo dõi ảnh bìa và ontology

Biên soạn · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · Giám đốc điều hành M-Robo

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Кабинет Лопиталя — урок о сущности 0/0

Серия исследовательских разборов **правила Лопиталя**, рассчитанная даже на тех, кому производная пока непонятна. Основана на инфографике matharium «L'Hôpital's Rule» и статье о типичных ошибках применения правила Лопиталя. Разделена на 12 глав: пределы → 0/0 → наклон и производная → касательная и приближение → правило Лопиталя → повторение, ∞/∞ и преобразования → два разбора ошибок → история и ИИ. В каждой главе свой формат занятий (дискуссия 1 на 1, групповое задание, битва вычислений, доклад, ролевая игра, дебаты, квиз и др.).

- Доктор — учитель · Исследователь-дрозофила, АбаБот — ассистенты · Студенты: стажёры Сия и Моа, ассистент Хару, неизвестные X1·X2·X3
- 1 группа «числительная»: Сия, Хару, X1 / 2 группа «знаменательная»: Моа, X2, X3 (правило Лопиталя дифференцирует числитель и знаменатель отдельно)

**Открыть сразу:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Эта серия доступна на корейском языке (оригинал) и на шести иностранных языках.

- Как выбрать: в верхнем меню выберите окно 🌐 «Язык» или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, страница откроется сразу.
- Чтобы сразу открыть страницу на нужном языке, добавьте в конец адреса что-то вроде `?lang=en`.
- Файлы переводов имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятий | Ключевой вопрос |
|---|---|---|---|
| 00 | [Вводное занятие](index.ru.html) | Вводное занятие | Как найти истинное значение выражения, похожего на 0 ÷ 0? И когда этот способ даёт сбой? |
| 01 | [Пределы — приближение и совпадение](01_limits.ru.html) | Вводная лекция + короткий тест | Можно ли понять, к чему стремится значение выражения, если не подставлять x = 2, а только приближаться? |
| 02 | [Загадка 0/0 — неопределённый вид](02_zero_over_zero.ru.html) | Дискуссия 1 на 1 | Почему предел выражения, у которого и числитель, и знаменатель стремятся к нулю, не определяется однозначно? |
| 03 | [Наклон и производная заново](03_slope_derivative.ru.html) | Групповое задание | Как измерить наклон в «одной точке» кривой, если точка всего одна? |
| 04 | [Увеличиваем — прямая: касательная и отношение двух функций](04_tangent_ratio.ru.html) | Доклад | Если две функции одновременно обращаются в 0 в одной точке, почему отношение двух значений рядом с ней совпадает с «отношением наклонов»? |
| 05 | [Правило Лопиталя — дифференцируем числитель и знаменатель отдельно](05_lhopital_rule.ru.html) | Битва вычислений | Когда можно найти предел выражения вида 0/0 или ∞/∞, дифференцируя числитель и знаменатель по отдельности? |
| 06 | [Ещё одна производная — повторение и остановка](06_repeat_and_stop.ru.html) | Групповое обсуждение | Что делать, если после дифференцирования по Лопиталю снова получилось 0/0? И когда остановиться? |
| 07 | [Гонка бесконечностей — ∞/∞ и скорости роста](07_infinity_race.ru.html) | Битва вычислений | Что происходит, когда числитель и знаменатель оба бесконечно растут? Куда стремится отношение? Работает ли здесь Лопиталь? |
| 08 | [Преобразование к нужному виду — 0·∞, 1^∞, ∞−∞](08_other_forms.ru.html) | Ролевая игра | Как превратить неопределённости вроде 0 × ∞ или 1^∞, которые не являются дробями, в вид, где можно применить правило Лопиталя? |
| 09 | [Разбор ошибок ① — вычислительные ошибки](09_mistakes_calc.ru.html) | Дебаты «за и против» | Какая самая частая причина ошибок в вычислениях при применении правила Лопиталя и какой привычкой их можно избежать? |
| 10 | [Разбор ошибок ② — нарушение условий](10_mistakes_conditions.ru.html) | Дискуссия 1 на 1 | Даже если проверили 0/0 и соблюли процедуру, почему правило Лопиталя иногда выдаёт неверный результат? |
| 11 | [История и ИИ — от письма Бернулли до компьютеров](11_history_ai.ru.html) | Доклад + вопросы | Почему правило называется именем Лопиталя? И как компьютер и ИИ работают со значением «при приближении»? |
| 12 | [Итоги — финальный квиз и защита проекта](12_final_review.ru.html) | Квиз + защита проекта | Получив незнакомую задачу на предел, в каком порядке стоит рассуждать, чтобы правильно применить правило Лопиталя и не ошибиться? |
| Последняя глава | [Практический полигон](practice/index.ru.html) | Симулятор | Что будет, если управлять заводом измерения скорости дронов, банком сложных процентов и центром проверки ИИ, работая со значением «при приближении» на практике? |

Базовый курс: 01–07, 09, 11, 12 → практический полигон · Углублённый: 08, 10 (три шага в каждой главе свёрнуты)

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешние запросы только для шрифтов, хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, квизы и битвы (`lab.js`), рисунки-опыты (`widgets.js` ← `assets/src/w1.js, w2.js`), практический полигон (`practice.js`), рисунки персонажей (`sprites.js`), индекс знаний и пакет (`js/kgx.js`)
- `content/` — данные контента по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`)
- `tools/make_covers.py` — пиксель-арт обложки-заменители, `tools/check_pages.py` — проверка в headless Chrome (390·1280 px, ошибки консоли, пустые рисунки персонажей, битвы)
- `img/source/` — исходные инфографики (предоставлены пользователем), `img/cover/`·`img/og/` — обложки и превью для публикации
- `docs/IMG_specs.md` — статус обложек, `docs/COVER_PROMPTS_lhopital_pixel.md` — промпты для рисунков (14 обложек + 12 иллюстраций), `docs/WORK_NOTES.md` — карточки фактов, исправления исходного материала, проверки расчётов и журнал верификации, `docs/PERSONA_REVIEW.md` — результаты проверки персонажей
- `cover_manifest.json` — файл связи для статуса обложек и онтологии

Автор · Ан Сансун (https://adminmrobo.github.io/who_am_i/who_am_i.html) · генеральный директор M-Robo

---

<a id="en"></a>

# L'Hôpital Class — The lesson that uncovers what 0/0 really is

This is a research-lab explainer series on **L'Hôpital's Rule**, written so that students who find differentiation confusing can still follow. Based on matharium's "L'Hôpital's Rule" infographic and a summary article on L'Hôpital misuse cases, it is split into 12 chapters in this order: limits → 0/0 → slopes and derivatives → tangent approximation → L'Hôpital's Rule → repetition, ∞/∞, and rewriting → two mistake-note volumes → history and AI. Each chapter uses a different class format (1:1 debate, group project, calculation battle, presentation class, role-play, pro/con debate, pop quiz, etc.).

- Teacher: the Doctor · TAs: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, secret X1·X2·X3
- Team 1 "Numerator team": Sia·Haru·X1 / Team 2 "Denominator team": Moa·X2·X3 (because L'Hôpital differentiates numerator and denominator separately)

**View it now:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Automatic switching: on your first visit to a Korean page, if your browser language is a supported one, you are moved to that language edition. If you open a translated URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open directly in that language.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View it now |
|---|---|---|
| 한국어 | `index.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Core question |
|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | How can we find the true value of an expression that looks like 0 ÷ 0? And when does that method fail? |
| 01 | [Limits — getting close and becoming equal](01_limits.en.html) | First lecture + pop quiz | Without plugging in x = 2, can you still tell where the value of the expression is heading as x approaches 2? |
| 02 | [The 0/0 puzzle — an undetermined form](02_zero_over_zero.en.html) | 1:1 debate | Why can't the limit of an expression where both numerator and denominator head to 0 be determined uniquely? |
| 03 | [Rethinking slopes and derivatives](03_slope_derivative.en.html) | Group project | How can we measure the slope at a single point on a curve, when there's only one point? |
| 04 | [Zoom in and it's a straight line — tangents and the ratio of two functions](04_tangent_ratio.en.html) | Presentation class | When two functions both reach 0 at the same point, why does their ratio near that point equal the ratio of their slopes? |
| 05 | [L'Hôpital's Rule — differentiate top and bottom separately](05_lhopital_rule.en.html) | Calculation battle | When is it valid to find the limit of a 0/0 or ∞/∞ expression by differentiating numerator and denominator separately? |
| 06 | [Differentiate once more — repetition and stopping](06_repeat_and_stop.en.html) | Group discussion | What if you apply L'Hôpital and still get 0/0? And when should you stop? |
| 07 | [The infinity race — ∞/∞ and growth speeds](07_infinity_race.en.html) | Calculation battle | When both the numerator and denominator grow endlessly, where does their ratio go? Can L'Hôpital be used here too? |
| 08 | [Rewrite to fit — 0·∞, 1^∞, ∞−∞](08_other_forms.en.html) | Role-play class | How can indeterminate forms that aren't fractions, like 0 × ∞ or 1^∞, be turned into a form where L'Hôpital can be used? |
| 09 | [Mistake notes ① — calculation slips](09_mistakes_calc.en.html) | Pro/con debate | Why does L'Hôpital's rule go wrong most often in calculations, and what habit prevents it? |
| 10 | [Mistake notes ② — violated conditions](10_mistakes_conditions.en.html) | 1:1 debate | Even when you've confirmed 0/0 and followed the procedure, why does L'Hôpital sometimes give a wrong conclusion? |
| 11 | [History and AI — from Bernoulli's letter to computers](11_history_ai.en.html) | Presentation + Q&A | Why is this rule named after L'Hôpital? And how do computers and AI handle the "value when approaching"? |
| 12 | [Synthesis — the final quiz and graduation presentation](12_final_review.en.html) | Pop quiz + graduation presentation | When handed an unfamiliar limit problem, what order of thinking lets you apply L'Hôpital correctly without mistakes? |
| Final chapter | [Practice workshop](practice/index.en.html) | Simulator | Run a drone speedometer factory, a compound interest bank, and an AI grading room, and work directly with "the value when approaching"? |

Basic track: 01–07, 09, 11, 12 → practice workshop · Advanced: 08, 10 (the 3-step sections in each chapter are collapsed)

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, glossary, quizzes, and battles (`lab.js`), picture experiments (`widgets.js` ← `assets/src/w1.js, w2.js`), practice workshop (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`)
- `tools/make_covers.py` — pixel-art replacement covers; `tools/check_pages.py` — headless Chrome checks (390 and 1280px, console errors, empty character art, battles)
- `img/source/` — source infographic (supplied by the user); `img/cover/` and `img/og/` — covers and share previews
- `docs/IMG_specs.md` — cover status; `docs/COVER_PROMPTS_lhopital_pixel.md` — image prompts for Genspark (14 covers + 12 explanatory images); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and verification records; `docs/PERSONA_REVIEW.md` — persona review results
- `cover_manifest.json` — link file for the cover and ontology status board

Written by Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · CEO, M-Robo Inc.

---

<a id="zh"></a>

# 洛必达教室 — 揭开 0/0 真面目的课

这是为了让对微分仍感到困惑的学生也能跟上而制作的**洛必达法则**研究室讲解系列。以 matharium「L'Hôpital's Rule」信息图和洛必达误用案例整理文章为基础，按 极限 → 0/0 → 斜率与导数 → 切线近似 → 洛必达法则 → 重复、∞/∞与变形 → 两本错题本 → 历史与AI 的顺序分为12章。每章采用不同的授课形式（1对1讨论、小组作业、计算对决、展示课、角色扮演、正反方辩论、小测验等）。

- 教授：博士 · 助教：果蝇研究员、算盘宝 · 学员：实习生西娅、实习生茉雅、助手小Haru、未公开 X1·X2·X3
- 第1组「分子组」西娅·小Haru·X1 / 第2组「分母组」茉雅·X2·X3（因为洛必达法则是分别对分子和分母求导的）

**直接查看：** https://adminmrobo.github.io/adminmrobo-lhopital_lab/（开启 GitHub Pages 后即可访问）

## 语言

本系列有韩语原版和6种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文网址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 章 | 标题 | 授课形式 | 核心问题 |
|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | 看起来像 0 ÷ 0 的式子，真正的值该怎么求？而这个方法又在什么时候会出错？ |
| 01 | [极限 — 无限接近与最终相等](01_limits.zh.html) | 开场讲解 + 小测验 | 不把x代入2，只让它不断靠近，能知道式子的值会趋向哪里吗？ |
| 02 | [0/0之谜 — 不确定的形式](02_zero_over_zero.zh.html) | 1对1讨论 | 分子和分母都趋向 0 的式子，为什么极限不能唯一确定？ |
| 03 | [重新理解斜率与导数](03_slope_derivative.zh.html) | 小组作业 | 曲线上“一个点”的斜率，只有一个点，怎么测量？ |
| 04 | [放大即为直线 — 切线与两个函数之比](04_tangent_ratio.zh.html) | 展示课 | 两个函数在同一点同时为0时，它们附近两个值之比为什么会等于“斜率之比”？ |
| 05 | [洛必达法则 — 分子分母分别求导](05_lhopital_rule.zh.html) | 计算对决 | 对于 0/0 或 ∞/∞ 形式的极限,什么时候可以分别对分子和分母求导再求极限? |
| 06 | [再求一次导 — 重复与停止](06_repeat_and_stop.zh.html) | 小组讨论 | 用洛必达求导后仍是0/0，该怎么办？什么时候该停止？ |
| 07 | [无穷大竞赛 — ∞/∞与增长速度](07_infinity_race.zh.html) | 计算对决 | 分子与分母都无限增大时，它们的比会趋向何处？洛必达在这里也能用吗？ |
| 08 | [变形后使用 — 0·∞、1^∞、∞−∞](08_other_forms.zh.html) | 角色扮演课 | 像0 × ∞或1^∞这样不是分数的不定式，怎样变形成能用洛必达的形式？ |
| 09 | [错题本① — 计算失误型](09_mistakes_calc.zh.html) | 正反方辩论 | 洛必达计算出错最常见的原因是什么？用什么习惯可以避免？ |
| 10 | [错题本② — 违反条件型](10_mistakes_conditions.zh.html) | 1对1讨论 | 0/0 也确认了，步骤也遵守了，洛必达为什么还会得出荒谬的结论？ |
| 11 | [历史与AI — 从伯努利的信到计算机](11_history_ai.zh.html) | 展示 + 问答 | 这条法则为什么以洛必达之名流传？而电脑和 AI 又如何处理「逼近时的值」？ |
| 12 | [综合 — 期末小测验与毕业报告](12_final_review.zh.html) | 小测验 + 毕业报告 | 遇到从未见过的极限题时，按怎样的顺序思考，才能正确使用洛必达法则而不出错？ |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | 经营无人机测速工厂、复利银行、AI评分室，亲手处理「趋近时的值」会怎样？ |

基础路线：01~07、09、11、12 → 实战练习场 · 进阶：08、10（每章的3个步骤均已折叠）

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 共用样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图像实验（`widgets.js` ← `assets/src/w1.js, w2.js`）、实战练习场（`practice.js`）、角色图（`sprites.js`）、知识索引·打包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`）
- `tools/make_covers.py` — 像素风替代封面，`tools/check_pages.py` — 无头Chrome检查（390·1280px、控制台错误、空角色图、对决）
- `img/source/` — 原始信息图（用户提供），`img/cover/`·`img/og/` — 封面与分享预览图
- `docs/IMG_specs.md` — 封面现状，`docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark 用图提示词（封面14 + 说明图12），`docs/WORK_NOTES.md` — 事实卡、原始资料修正、验算与验证记录，`docs/PERSONA_REVIEW.md` — 角色检查结果
- `cover_manifest.json` — 连接封面与本体现状看板的文件

撰文 · 安相善（https://adminmrobo.github.io/who_am_i/who_am_i.html）· M-Robo 公司 CEO

---

<a id="ja"></a>

# ロピタル教室 — 0/0の正体を明かす授業

微分がまだ混乱しやすい学生にもついてこられるように作った、**ロピタルの定理**の研究室解説シリーズです。matharium「L'Hôpital's Rule」インフォグラフィックとロピタルの誤用事例のまとめ記事を土台に、極限 → 0/0 → 傾きと微分 → 接線近似 → ロピタルの定理 → 繰り返し・∞/∞・作り替え → 間違いノート2冊 → 歴史とAI の順に12章へ分けました。各章は授業形式（1対1の討論、班ごとの課題、計算バトル、発表授業、ロールプレイ、賛否討論、小テストなど）を変えて進めます。

- 先生: 博士 · 助教: ショウジョウバエ研究員、アバボット · 受講生: インターンのシア、インターンのモア、助手のハル、未公開 X1・X2・X3
- 1班「分子班」シア・ハル・X1 / 2班「分母班」モア・X2・X3（ロピタルは分子と分母を別々に微分するからです）

**すぐ見る:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html （GitHub Pagesを有効にすると開けます）

## 言語

このシリーズは韓国語の原本と、外国語版6つで読めます。

- 選び方: 画面最上部のメニューにある🌐言語選択の箱、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版に移動します。翻訳版のURLから入った場合はそのまま開きます。
- URLの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形式です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 章 | タイトル | 授業形式 | 中心の問い |
|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | 0 ÷ 0のように見える式の本当の値は、どうやって求めるのだろうか？ そして、その方法はいつ間違えるのだろうか？ |
| 01 | [極限 — 近づくことと等しくなること](01_limits.ja.html) | 最初の講義 + 小テスト | xを2に「入れずに」近づけるだけで、式の値がどこへ向かうかわかるだろうか？ |
| 02 | [0/0のなぞ — 決まらない形](02_zero_over_zero.ja.html) | 1対1の討論 | 分子も0、分母も0へ向かう式の極限は、なぜ一つに決まらないのか？ |
| 03 | [傾きと微分を組み直す](03_slope_derivative.ja.html) | 班ごとの課題 | 曲線上の「一点」での傾きは、点が一つしかないのにどうやって測れるのか？ |
| 04 | [拡大すると直線 — 接線と2つの関数の比](04_tangent_ratio.ja.html) | 発表授業 | 二つの関数が同じ点で同時に 0 になるとき、その近くで二つの値の比はなぜ「傾きの比」と同じになるのか？ |
| 05 | [ロピタルの定理 — 上と下を別々に微分する](05_lhopital_rule.ja.html) | 計算バトル | 0/0や∞/∞の式の極限を、分子と分母を別々に微分して求めてよいのはいつだろうか？ |
| 06 | [もう一度微分 — 繰り返しと止めどき](06_repeat_and_stop.ja.html) | 班ごとの討論 | ロピタルで微分したのに、まだ0/0になったらどうする？ そしていつ止めるべきだろうか？ |
| 07 | [無限大の競争 — ∞/∞と伸びる速さ](07_infinity_race.ja.html) | 計算バトル | 分子と分母がともに果てしなく大きくなるとき、その比はどこへ向かうのか？ ロピタルはここでも使えるのか？ |
| 08 | [作り替えて書く — 0·∞, 1^∞, ∞−∞](08_other_forms.ja.html) | ロールプレイ授業 | 0 × ∞ や 1^∞ のように分数ではない不定形は、どうすればロピタルを使える形に変えられるか？ |
| 09 | [間違いノート① — 計算ミス型](09_mistakes_calc.ja.html) | 賛否討論 | ロピタルの計算が間違う最もよくある理由は何で、どんな習慣で防げるだろうか？ |
| 10 | [間違いノート② — 条件違反型](10_mistakes_conditions.ja.html) | 1対1の討論 | 0/0も確認し、手順も守ったのに、ロピタルが間違った結論を出すのはなぜ起きるのか？ |
| 11 | [歴史とAI — ベルヌーイの手紙からコンピュータまで](11_history_ai.ja.html) | 発表 + 質疑応答 | このルールはなぜロピタルの名前で呼ばれるのか? そして、コンピュータと AI は「近づいていく先の値」をどう扱うのか? |
| 12 | [総合 — 期末の小テストと卒業発表](12_final_review.ja.html) | 小テスト + 卒業発表 | 初めて見る極限の問題を受けたとき、どんな順序で考えれば、ロピタルを正しく使え、間違えずに済むでしょうか? |
| 最後の章 | [実践演習場](practice/index.ja.html) | シミュレーター | ドローン速度計工場 · 複利銀行 · AI採点室を運営しながら「近づくときの値」を直接扱うと？ |

基本コース: 01〜07, 09, 11, 12 → 実践演習場 · 応用: 08, 10（各章の3ステップは折りたたんであります）

## 構成

- `index.html`, `NN_*.html`, `practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザの保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1.js, w2.js`）、実践演習場（`practice.js`）、キャラクター画像（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）
- `tools/make_covers.py` — ピクセルアート代替の表紙、`tools/check_pages.py` — ヘッドレスChromeによる点検（390・1280px、コンソールエラー、空のキャラクター画像、対決）
- `img/source/` — 原資料のインフォグラフィック（ユーザー提供）、`img/cover/`・`img/og/` — 表紙と共有プレビュー
- `docs/IMG_specs.md` — 表紙の現状、`docs/COVER_PROMPTS_lhopital_pixel.md` — ジェンスパーク用の画像プロンプト（表紙14 + 説明画像12）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・検証の記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査の結果
- `cover_manifest.json` — 表紙・オントロジー現況ボードの接続ファイル

文 · アン・サンソン (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (株)M-Robo 代表

---

<a id="uz"></a>

# L'Hôpital darsxonasi — 0/0 sirini ochadigan dars

Hosila hali chalkash bo'lgan talabalar ham tushunishi uchun tayyorlangan **L'Hôpital teoremasi** bo'yicha ilmiy-tadqiqot seriyasi. matharium «L'Hôpital's Rule» infografikasi va L'Hôpital qoidasini noto'g'ri qo'llash bo'yicha matn asosida: limit → 0/0 → og'ish va hosila → urinma yaqinlashishi → L'Hôpital teoremasi → takrorlash, ∞/∞ va shaklni o'zgartirish → ikkita xatolar daftari → tarix va AI tartibida 12 bobga bo'lingan. Har bobda boshqacha dars shakli (1:1 munozara, guruh topshirig'i, hisoblash bellashuvi, taqdimot darsi, rolli o'yin, ha/yo'q munozarasi, viktorina va boshqalar) ishlatilgan.

- Doktor: Doktor · Yordamchilar: Meva pashshasi tadqiqotchisi, AbaBot · Talabalar: stajyor Sia, stajyor Moa, yordamchi Haru, nomalum X1·X2·X3
- 1-guruh «surat guruhi»: Sia·Haru·X1 / 2-guruh «maxraj guruhi»: Moa·X2·X3 (L'Hôpital surat va maxrajni alohida differensiallaydi)

**Bevosita ko'rish:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriyani koreys tilidagi asl nusxada va 6 ta tarjimada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys tilidagi sahifaga birinchi marta kirsangiz va brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi sahifaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shilsa, o'sha tilda darhol ochiladi.
- Tarjima fayllari `nom.til_kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita ko'rish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Asosiy savol |
|---|---|---|---|
| 00 | [Oriyentatsiya](index.uz.html) | Oriyentatsiya | 0 ÷ 0 ko'rinishidagi ifodaning haqiqiy qiymatini qanday topamiz? Va bu usul qachon xato beradi? |
| 01 | [Limit — yaqinlashish va tenglashish](01_limits.uz.html) | Birinchi ma'ruza + test | x ni 2 ga «qo'ymasdan» yaqinlashtirsangiz ham, ifodaning qiymati qayerga intilishini bilish mumkinmi? |
| 02 | [0/0 topishmog'i — aniqlanmagan ko'rinish](02_zero_over_zero.uz.html) | 1:1 munozara | Surat ham, maxraj ham 0 ga intilsa, ifodaning limiti nega yagona bo'lib chiqmaydi? |
| 03 | [Og'ish va hosilani qayta tushunish](03_slope_derivative.uz.html) | Guruh topshirig'i | Egri chiziqdagi «bitta nuqta»da og'ishni, nuqta yagona bo'lsa, qanday o'lchash mumkin? |
| 04 | [Kattalashtirsang — to'g'ri chiziq: urinma va ikki funksiya nisbati](04_tangent_ratio.uz.html) | Taqdimot darsi | Ikki funksiya bir nuqtada bir vaqtda 0 bo'lganda, o'sha yaqinda ularning qiymatlari nisbati nega «og'ishlar nisbati»ga teng bo'ladi? |
| 05 | [L'Hôpital teoremasi — surat va maxrajni alohida differensiallash](05_lhopital_rule.uz.html) | Hisoblash bellashuvi | 0/0 yoki ∞/∞ ko'rinishdagi limitni surat va maxrajni alohida differensiallab hisoblash qachon mumkin? |
| 06 | [Yana bir marta differensiallash — takrorlash va to'xtash](06_repeat_and_stop.uz.html) | Guruh munozarasi | L'Hôpital bilan differensiallagandan keyin ham yana 0/0 chiqsa nima qilamiz? Qachon to'xtash kerak? |
| 07 | [Cheksizlik poygasi — ∞/∞ va o'sish tezligi](07_infinity_race.uz.html) | Hisoblash bellashuvi | Surat va maxraj ikkalasi cheksiz ortganda, ularning nisbati qayerga boradi? Bu yerda ham L'Hôpital ishlaydimi? |
| 08 | [Shaklini o'zgartirib yozish — 0·∞, 1^∞, ∞−∞](08_other_forms.uz.html) | Rolli o'yin darsi | 0 × ∞ yoki 1^∞ kabi kasr bo'lmagan aniqlanmagan ko'rinishlarni L'Hôpital qo'llanadigan shaklga qanday keltirish mumkin? |
| 09 | [Xatolar daftari ① — hisoblash xatolari](09_mistakes_calc.uz.html) | Ha/yo'q munozarasi | L'Hôpital hisobida eng ko'p uchraydigan xato sabablari qanday va ularni qanday odat bilan oldini olish mumkin? |
| 10 | [Xatolar daftari ② — shartlar buzilishi](10_mistakes_conditions.uz.html) | 1:1 munozara | 0/0 ekanini tekshirib, qadamlarni ham to'g'ri bajarsangiz ham, L'Hôpital nega noto'g'ri natija berishi mumkin? |
| 11 | [Tarix va AI — Bernulli xatidan kompyuterigacha](11_history_ai.uz.html) | Taqdimot + savol-javob | Bu qoida nega L'Hôpital nomi bilan ataladi? Kompyuter va AI «yaqinlashgandagi qiymat»ni qanday hal qiladi? |
| 12 | [Yakun — yakuniy test va bitiruv taqdimoti](12_final_review.uz.html) | Test + bitiruv taqdimoti | Ilgari ko'rilmagan limit masalasi berilganda, L'Hôpital'ni to'g'ri va xatosiz qo'llash uchun qanday tartibda fikrlash kerak? |
| Oxirgi bob | [Amaliy mashg'ulot xonasi](practice/index.uz.html) | Simulyator | Dron tezlik o'lchagich zavodi, murakkab foiz banki va AI baholash xonasini boshqarib, «yaqinlashgandagi qiymat»ni bevosita hal qilsak? |

Asosiy kurs: 01–07, 09, 11, 12 → amaliy mashg'ulot xonasi · Chuqur kurs: 08, 10 (har bobdagi 3-bosqich yig'ilgan holda)

## Tuzilma

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan yuklanadi, brauzer xotirasidan foydalanilmaydi)
- `assets/` — umumiy uslub (`lab.css`), personajlar, atamalar, viktorina va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1.js, w2.js`), amaliy mashg'ulot xonasi (`practice.js`), personaj rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar mazmuni ma'lumotlari, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`)
- `tools/make_covers.py` — piksel-art muqova zaxirasi, `tools/check_pages.py` — headless Chrome tekshiruvi (390·1280px, konsol xatolari, bo'sh personaj rasmlari, bellashuv)
- `img/source/` — asl infografika (foydalanuvchi taqdim etgan), `img/cover/`·`img/og/` — muqovalar va ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqovalar holati, `docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark uchun rasm so'rovlari (muqova 14 + tushuntirish rasmi 12), `docs/WORK_NOTES.md` — faktlar kartasi, asl manbani tuzatish, tekshiruv va sinov yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi natijalari
- `cover_manifest.json` — muqovalar va onto-holat jadvali uchun bog'lovchi fayl

Muallif · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · M-Robo kompaniyasi rahbari

---

<a id="ru"></a>

# Кабинет Лопиталя — урок о сущности 0/0

Серия исследовательских разборов **правила Лопиталя**, рассчитанная даже на тех, кому производная пока непонятна. Основана на инфографике matharium «L'Hôpital's Rule» и статье о типичных ошибках применения правила Лопиталя. Разделена на 12 глав: пределы → 0/0 → наклон и производная → касательная и приближение → правило Лопиталя → повторение, ∞/∞ и преобразования → два разбора ошибок → история и ИИ. В каждой главе свой формат занятий (дискуссия 1 на 1, групповое задание, битва вычислений, доклад, ролевая игра, дебаты, квиз и др.).

- Доктор — учитель · Исследователь-дрозофила, АбаБот — ассистенты · Студенты: стажёры Сия и Моа, ассистент Хару, неизвестные X1·X2·X3
- 1 группа «числительная»: Сия, Хару, X1 / 2 группа «знаменательная»: Моа, X2, X3 (правило Лопиталя дифференцирует числитель и знаменатель отдельно)

**Открыть сразу:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Эта серия доступна на корейском языке (оригинал) и на шести иностранных языках.

- Как выбрать: в верхнем меню выберите окно 🌐 «Язык» или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, страница откроется сразу.
- Чтобы сразу открыть страницу на нужном языке, добавьте в конец адреса что-то вроде `?lang=en`.
- Файлы переводов имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятий | Ключевой вопрос |
|---|---|---|---|
| 00 | [Вводное занятие](index.ru.html) | Вводное занятие | Как найти истинное значение выражения, похожего на 0 ÷ 0? И когда этот способ даёт сбой? |
| 01 | [Пределы — приближение и совпадение](01_limits.ru.html) | Вводная лекция + короткий тест | Можно ли понять, к чему стремится значение выражения, если не подставлять x = 2, а только приближаться? |
| 02 | [Загадка 0/0 — неопределённый вид](02_zero_over_zero.ru.html) | Дискуссия 1 на 1 | Почему предел выражения, у которого и числитель, и знаменатель стремятся к нулю, не определяется однозначно? |
| 03 | [Наклон и производная заново](03_slope_derivative.ru.html) | Групповое задание | Как измерить наклон в «одной точке» кривой, если точка всего одна? |
| 04 | [Увеличиваем — прямая: касательная и отношение двух функций](04_tangent_ratio.ru.html) | Доклад | Если две функции одновременно обращаются в 0 в одной точке, почему отношение двух значений рядом с ней совпадает с «отношением наклонов»? |
| 05 | [Правило Лопиталя — дифференцируем числитель и знаменатель отдельно](05_lhopital_rule.ru.html) | Битва вычислений | Когда можно найти предел выражения вида 0/0 или ∞/∞, дифференцируя числитель и знаменатель по отдельности? |
| 06 | [Ещё одна производная — повторение и остановка](06_repeat_and_stop.ru.html) | Групповое обсуждение | Что делать, если после дифференцирования по Лопиталю снова получилось 0/0? И когда остановиться? |
| 07 | [Гонка бесконечностей — ∞/∞ и скорости роста](07_infinity_race.ru.html) | Битва вычислений | Что происходит, когда числитель и знаменатель оба бесконечно растут? Куда стремится отношение? Работает ли здесь Лопиталь? |
| 08 | [Преобразование к нужному виду — 0·∞, 1^∞, ∞−∞](08_other_forms.ru.html) | Ролевая игра | Как превратить неопределённости вроде 0 × ∞ или 1^∞, которые не являются дробями, в вид, где можно применить правило Лопиталя? |
| 09 | [Разбор ошибок ① — вычислительные ошибки](09_mistakes_calc.ru.html) | Дебаты «за и против» | Какая самая частая причина ошибок в вычислениях при применении правила Лопиталя и какой привычкой их можно избежать? |
| 10 | [Разбор ошибок ② — нарушение условий](10_mistakes_conditions.ru.html) | Дискуссия 1 на 1 | Даже если проверили 0/0 и соблюли процедуру, почему правило Лопиталя иногда выдаёт неверный результат? |
| 11 | [История и ИИ — от письма Бернулли до компьютеров](11_history_ai.ru.html) | Доклад + вопросы | Почему правило называется именем Лопиталя? И как компьютер и ИИ работают со значением «при приближении»? |
| 12 | [Итоги — финальный квиз и защита проекта](12_final_review.ru.html) | Квиз + защита проекта | Получив незнакомую задачу на предел, в каком порядке стоит рассуждать, чтобы правильно применить правило Лопиталя и не ошибиться? |
| Последняя глава | [Практический полигон](practice/index.ru.html) | Симулятор | Что будет, если управлять заводом измерения скорости дронов, банком сложных процентов и центром проверки ИИ, работая со значением «при приближении» на практике? |

Базовый курс: 01–07, 09, 11, 12 → практический полигон · Углублённый: 08, 10 (три шага в каждой главе свёрнуты)

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешние запросы только для шрифтов, хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, квизы и битвы (`lab.js`), рисунки-опыты (`widgets.js` ← `assets/src/w1.js, w2.js`), практический полигон (`practice.js`), рисунки персонажей (`sprites.js`), индекс знаний и пакет (`js/kgx.js`)
- `content/` — данные контента по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`)
- `tools/make_covers.py` — пиксель-арт обложки-заменители, `tools/check_pages.py` — проверка в headless Chrome (390·1280 px, ошибки консоли, пустые рисунки персонажей, битвы)
- `img/source/` — исходные инфографики (предоставлены пользователем), `img/cover/`·`img/og/` — обложки и превью для публикации
- `docs/IMG_specs.md` — статус обложек, `docs/COVER_PROMPTS_lhopital_pixel.md` — промпты для рисунков (14 обложек + 12 иллюстраций), `docs/WORK_NOTES.md` — карточки фактов, исправления исходного материала, проверки расчётов и журнал верификации, `docs/PERSONA_REVIEW.md` — результаты проверки персонажей
- `cover_manifest.json` — файл связи для статуса обложек и онтологии

Автор · Ан Сансун (https://adminmrobo.github.io/who_am_i/who_am_i.html) · генеральный директор M-Robo

---

<a id="vi"></a>

# Lớp L'Hôpital — Bài giảng làm rõ bản chất của 0/0

Đây là loạt bài giải thích trong phòng nghiên cứu về **định lý L'Hôpital**, được viết để cả những học viên còn chưa rõ về đạo hàm vẫn có thể theo kịp. Dựa trên infographic «L'Hôpital's Rule» của matharium và bài tổng hợp các ví dụ dùng sai quy tắc L'Hôpital, nội dung được chia thành 12 chương theo thứ tự: giới hạn → 0/0 → độ dốc và đạo hàm → xấp xỉ tiếp tuyến → định lý L'Hôpital → lặp, ∞/∞ và biến đổi → hai sổ lỗi → lịch sử và AI. Mỗi chương dùng một hình thức lớp học khác nhau (tranh luận 1:1, bài tập nhóm, đấu tính toán, thuyết trình, nhập vai, tranh luận đúng sai, kiểm tra ngắn, v.v.).

- Giảng viên: Tiến sĩ · Trợ giảng: Nhà nghiên cứu Ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, Bí mật X1·X2·X3
- Nhóm 1 «nhóm tử số» Sia·Haru·X1 / Nhóm 2 «nhóm mẫu số» Moa·X2·X3 (vì L'Hôpital lấy đạo hàm riêng tử và mẫu)

**Xem ngay:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html (mở khi bật GitHub Pages)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là một ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản dịch tương ứng. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp học | Câu hỏi cốt lõi |
|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | Làm sao tìm được giá trị thật của biểu thức trông như 0 ÷ 0? Và phương pháp đó khi nào thì sai? |
| 01 | [Giới hạn — tiến lại gần và tiến tới cùng một giá trị](01_limits.vi.html) | Bài giảng mở đầu + kiểm tra ngắn | Không cần thay x = 2 vào, chỉ cần tiến dần tới 2, liệu có biết giá trị của biểu thức sẽ đi về đâu không? |
| 02 | [Bài toán 0/0 — dạng không xác định](02_zero_over_zero.vi.html) | Tranh luận 1:1 | Vì sao giới hạn của biểu thức mà cả tử lẫn mẫu đều tiến về 0 không được xác định duy nhất? |
| 03 | [Nhìn lại độ dốc và đạo hàm](03_slope_derivative.vi.html) | Bài tập nhóm | Độ dốc tại «một điểm» trên đường cong — nếu chỉ có một điểm thì đo bằng cách nào? |
| 04 | [Phóng to thì thành đường thẳng — tiếp tuyến và tỉ số hai hàm số](04_tangent_ratio.vi.html) | Buổi thuyết trình | Khi hai hàm cùng bằng 0 tại một điểm, vì sao tỉ lệ giá trị gần đó lại bằng “tỉ lệ độ dốc”? |
| 05 | [Định lý L'Hôpital — lấy đạo hàm riêng tử và mẫu](05_lhopital_rule.vi.html) | Đấu tính toán | Khi nào thì có thể tính giới hạn của biểu thức dạng 0/0 hoặc ∞/∞ bằng cách đạo hàm riêng tử và mẫu? |
| 06 | [Lấy đạo hàm thêm lần nữa — lặp và dừng](06_repeat_and_stop.vi.html) | Tranh luận nhóm | Đã đạo hàm theo L'Hôpital mà vẫn 0/0 thì làm sao? Và khi nào thì nên dừng? |
| 07 | [Cuộc đua vô cực — ∞/∞ và tốc độ tăng trưởng](07_infinity_race.vi.html) | Đấu tính toán | Khi cả tử và mẫu đều tăng vô hạn, tỉ số của chúng sẽ đi về đâu? L'Hôpital có dùng được ở đây không? |
| 08 | [Biến đổi để dùng — 0·∞, 1^∞, ∞−∞](08_other_forms.vi.html) | Lớp nhập vai | Những dạng vô định không phải phân số như 0 × ∞ hay 1^∞ sẽ được biến đổi thế nào để áp dụng được L'Hôpital? |
| 09 | [Sổ lỗi ① — lỗi tính toán](09_mistakes_calc.vi.html) | Tranh luận đúng sai | Nguyên nhân phổ biến nhất khiến phép tính L'Hôpital sai là gì, và có thể phòng tránh bằng thói quen nào? |
| 10 | [Sổ lỗi ② — vi phạm điều kiện](10_mistakes_conditions.vi.html) | Tranh luận 1:1 | Dù đã kiểm tra 0/0 và làm đúng quy trình, vì sao L'Hôpital vẫn có thể cho kết luận sai? |
| 11 | [Lịch sử và AI — từ lá thư của Bernoulli đến máy tính](11_history_ai.vi.html) | Thuyết trình + hỏi đáp | Vì sao quy tắc này mang tên L'Hôpital? Và máy tính với AI xử lý "giá trị khi tiến gần" như thế nào? |
| 12 | [Tổng hợp — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](12_final_review.vi.html) | Kiểm tra ngắn + thuyết trình tốt nghiệp | Khi gặp một bài toán giới hạn lạ, nên suy nghĩ theo thứ tự nào để dùng L'Hôpital đúng và không sai? |
| Chương cuối | [Phòng luyện tập thực hành](practice/index.vi.html) | Mô phỏng | Nếu vận hành xưởng đo tốc độ drone, ngân hàng lãi kép và phòng chấm điểm AI để trực tiếp xử lý «giá trị khi tiến gần» thì sao? |

Lộ trình cơ bản: 01~07, 09, 11, 12 → phòng luyện tập thực hành · Nâng cao: 08, 10 (3 bước trong mỗi chương được gấp lại)

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đấu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1.js, w2.js`), phòng luyện tập (`practice.js`), tranh nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script lắp ráp (`python3 tools/build.py`)
- `tools/make_covers.py` — ảnh bìa pixel art thay thế, `tools/check_pages.py` — kiểm tra bằng Chrome không giao diện (390·1280px, lỗi console, tranh nhân vật trống, đấu)
- `img/source/` — infographic gốc (do người dùng cung cấp), `img/cover/`·`img/og/` — ảnh bìa và ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — hiện trạng ảnh bìa, `docs/COVER_PROMPTS_lhopital_pixel.md` — prompt vẽ cho Genspark (14 ảnh bìa + 12 hình minh họa), `docs/WORK_NOTES.md` — thẻ sự kiện·sửa tài liệu gốc·kiểm tra lại·ghi chép xác minh, `docs/PERSONA_REVIEW.md` — kết quả kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết cho bảng theo dõi ảnh bìa và ontology

Biên soạn · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · Giám đốc điều hành M-Robo

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Lớp L'Hôpital — Bài giảng làm rõ bản chất của 0/0

Đây là loạt bài giải thích trong phòng nghiên cứu về **định lý L'Hôpital**, được viết để cả những học viên còn chưa rõ về đạo hàm vẫn có thể theo kịp. Dựa trên infographic «L'Hôpital's Rule» của matharium và bài tổng hợp các ví dụ dùng sai quy tắc L'Hôpital, nội dung được chia thành 12 chương theo thứ tự: giới hạn → 0/0 → độ dốc và đạo hàm → xấp xỉ tiếp tuyến → định lý L'Hôpital → lặp, ∞/∞ và biến đổi → hai sổ lỗi → lịch sử và AI. Mỗi chương dùng một hình thức lớp học khác nhau (tranh luận 1:1, bài tập nhóm, đấu tính toán, thuyết trình, nhập vai, tranh luận đúng sai, kiểm tra ngắn, v.v.).

- Giảng viên: Tiến sĩ · Trợ giảng: Nhà nghiên cứu Ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, Bí mật X1·X2·X3
- Nhóm 1 «nhóm tử số» Sia·Haru·X1 / Nhóm 2 «nhóm mẫu số» Moa·X2·X3 (vì L'Hôpital lấy đạo hàm riêng tử và mẫu)

**Xem ngay:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html (mở khi bật GitHub Pages)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là một ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản dịch tương ứng. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp học | Câu hỏi cốt lõi |
|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | Làm sao tìm được giá trị thật của biểu thức trông như 0 ÷ 0? Và phương pháp đó khi nào thì sai? |
| 01 | [Giới hạn — tiến lại gần và tiến tới cùng một giá trị](01_limits.vi.html) | Bài giảng mở đầu + kiểm tra ngắn | Không cần thay x = 2 vào, chỉ cần tiến dần tới 2, liệu có biết giá trị của biểu thức sẽ đi về đâu không? |
| 02 | [Bài toán 0/0 — dạng không xác định](02_zero_over_zero.vi.html) | Tranh luận 1:1 | Vì sao giới hạn của biểu thức mà cả tử lẫn mẫu đều tiến về 0 không được xác định duy nhất? |
| 03 | [Nhìn lại độ dốc và đạo hàm](03_slope_derivative.vi.html) | Bài tập nhóm | Độ dốc tại «một điểm» trên đường cong — nếu chỉ có một điểm thì đo bằng cách nào? |
| 04 | [Phóng to thì thành đường thẳng — tiếp tuyến và tỉ số hai hàm số](04_tangent_ratio.vi.html) | Buổi thuyết trình | Khi hai hàm cùng bằng 0 tại một điểm, vì sao tỉ lệ giá trị gần đó lại bằng “tỉ lệ độ dốc”? |
| 05 | [Định lý L'Hôpital — lấy đạo hàm riêng tử và mẫu](05_lhopital_rule.vi.html) | Đấu tính toán | Khi nào thì có thể tính giới hạn của biểu thức dạng 0/0 hoặc ∞/∞ bằng cách đạo hàm riêng tử và mẫu? |
| 06 | [Lấy đạo hàm thêm lần nữa — lặp và dừng](06_repeat_and_stop.vi.html) | Tranh luận nhóm | Đã đạo hàm theo L'Hôpital mà vẫn 0/0 thì làm sao? Và khi nào thì nên dừng? |
| 07 | [Cuộc đua vô cực — ∞/∞ và tốc độ tăng trưởng](07_infinity_race.vi.html) | Đấu tính toán | Khi cả tử và mẫu đều tăng vô hạn, tỉ số của chúng sẽ đi về đâu? L'Hôpital có dùng được ở đây không? |
| 08 | [Biến đổi để dùng — 0·∞, 1^∞, ∞−∞](08_other_forms.vi.html) | Lớp nhập vai | Những dạng vô định không phải phân số như 0 × ∞ hay 1^∞ sẽ được biến đổi thế nào để áp dụng được L'Hôpital? |
| 09 | [Sổ lỗi ① — lỗi tính toán](09_mistakes_calc.vi.html) | Tranh luận đúng sai | Nguyên nhân phổ biến nhất khiến phép tính L'Hôpital sai là gì, và có thể phòng tránh bằng thói quen nào? |
| 10 | [Sổ lỗi ② — vi phạm điều kiện](10_mistakes_conditions.vi.html) | Tranh luận 1:1 | Dù đã kiểm tra 0/0 và làm đúng quy trình, vì sao L'Hôpital vẫn có thể cho kết luận sai? |
| 11 | [Lịch sử và AI — từ lá thư của Bernoulli đến máy tính](11_history_ai.vi.html) | Thuyết trình + hỏi đáp | Vì sao quy tắc này mang tên L'Hôpital? Và máy tính với AI xử lý "giá trị khi tiến gần" như thế nào? |
| 12 | [Tổng hợp — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](12_final_review.vi.html) | Kiểm tra ngắn + thuyết trình tốt nghiệp | Khi gặp một bài toán giới hạn lạ, nên suy nghĩ theo thứ tự nào để dùng L'Hôpital đúng và không sai? |
| Chương cuối | [Phòng luyện tập thực hành](practice/index.vi.html) | Mô phỏng | Nếu vận hành xưởng đo tốc độ drone, ngân hàng lãi kép và phòng chấm điểm AI để trực tiếp xử lý «giá trị khi tiến gần» thì sao? |

Lộ trình cơ bản: 01~07, 09, 11, 12 → phòng luyện tập thực hành · Nâng cao: 08, 10 (3 bước trong mỗi chương được gấp lại)

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đấu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1.js, w2.js`), phòng luyện tập (`practice.js`), tranh nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script lắp ráp (`python3 tools/build.py`)
- `tools/make_covers.py` — ảnh bìa pixel art thay thế, `tools/check_pages.py` — kiểm tra bằng Chrome không giao diện (390·1280px, lỗi console, tranh nhân vật trống, đấu)
- `img/source/` — infographic gốc (do người dùng cung cấp), `img/cover/`·`img/og/` — ảnh bìa và ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — hiện trạng ảnh bìa, `docs/COVER_PROMPTS_lhopital_pixel.md` — prompt vẽ cho Genspark (14 ảnh bìa + 12 hình minh họa), `docs/WORK_NOTES.md` — thẻ sự kiện·sửa tài liệu gốc·kiểm tra lại·ghi chép xác minh, `docs/PERSONA_REVIEW.md` — kết quả kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết cho bảng theo dõi ảnh bìa và ontology

Biên soạn · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · Giám đốc điều hành M-Robo

---

<a id="en"></a>

# L'Hôpital Class — The lesson that uncovers what 0/0 really is

This is a research-lab explainer series on **L'Hôpital's Rule**, written so that students who find differentiation confusing can still follow. Based on matharium's "L'Hôpital's Rule" infographic and a summary article on L'Hôpital misuse cases, it is split into 12 chapters in this order: limits → 0/0 → slopes and derivatives → tangent approximation → L'Hôpital's Rule → repetition, ∞/∞, and rewriting → two mistake-note volumes → history and AI. Each chapter uses a different class format (1:1 debate, group project, calculation battle, presentation class, role-play, pro/con debate, pop quiz, etc.).

- Teacher: the Doctor · TAs: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, secret X1·X2·X3
- Team 1 "Numerator team": Sia·Haru·X1 / Team 2 "Denominator team": Moa·X2·X3 (because L'Hôpital differentiates numerator and denominator separately)

**View it now:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Automatic switching: on your first visit to a Korean page, if your browser language is a supported one, you are moved to that language edition. If you open a translated URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open directly in that language.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View it now |
|---|---|---|
| 한국어 | `index.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it now](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Core question |
|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | How can we find the true value of an expression that looks like 0 ÷ 0? And when does that method fail? |
| 01 | [Limits — getting close and becoming equal](01_limits.en.html) | First lecture + pop quiz | Without plugging in x = 2, can you still tell where the value of the expression is heading as x approaches 2? |
| 02 | [The 0/0 puzzle — an undetermined form](02_zero_over_zero.en.html) | 1:1 debate | Why can't the limit of an expression where both numerator and denominator head to 0 be determined uniquely? |
| 03 | [Rethinking slopes and derivatives](03_slope_derivative.en.html) | Group project | How can we measure the slope at a single point on a curve, when there's only one point? |
| 04 | [Zoom in and it's a straight line — tangents and the ratio of two functions](04_tangent_ratio.en.html) | Presentation class | When two functions both reach 0 at the same point, why does their ratio near that point equal the ratio of their slopes? |
| 05 | [L'Hôpital's Rule — differentiate top and bottom separately](05_lhopital_rule.en.html) | Calculation battle | When is it valid to find the limit of a 0/0 or ∞/∞ expression by differentiating numerator and denominator separately? |
| 06 | [Differentiate once more — repetition and stopping](06_repeat_and_stop.en.html) | Group discussion | What if you apply L'Hôpital and still get 0/0? And when should you stop? |
| 07 | [The infinity race — ∞/∞ and growth speeds](07_infinity_race.en.html) | Calculation battle | When both the numerator and denominator grow endlessly, where does their ratio go? Can L'Hôpital be used here too? |
| 08 | [Rewrite to fit — 0·∞, 1^∞, ∞−∞](08_other_forms.en.html) | Role-play class | How can indeterminate forms that aren't fractions, like 0 × ∞ or 1^∞, be turned into a form where L'Hôpital can be used? |
| 09 | [Mistake notes ① — calculation slips](09_mistakes_calc.en.html) | Pro/con debate | Why does L'Hôpital's rule go wrong most often in calculations, and what habit prevents it? |
| 10 | [Mistake notes ② — violated conditions](10_mistakes_conditions.en.html) | 1:1 debate | Even when you've confirmed 0/0 and followed the procedure, why does L'Hôpital sometimes give a wrong conclusion? |
| 11 | [History and AI — from Bernoulli's letter to computers](11_history_ai.en.html) | Presentation + Q&A | Why is this rule named after L'Hôpital? And how do computers and AI handle the "value when approaching"? |
| 12 | [Synthesis — the final quiz and graduation presentation](12_final_review.en.html) | Pop quiz + graduation presentation | When handed an unfamiliar limit problem, what order of thinking lets you apply L'Hôpital correctly without mistakes? |
| Final chapter | [Practice workshop](practice/index.en.html) | Simulator | Run a drone speedometer factory, a compound interest bank, and an AI grading room, and work directly with "the value when approaching"? |

Basic track: 01–07, 09, 11, 12 → practice workshop · Advanced: 08, 10 (the 3-step sections in each chapter are collapsed)

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, glossary, quizzes, and battles (`lab.js`), picture experiments (`widgets.js` ← `assets/src/w1.js, w2.js`), practice workshop (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`)
- `tools/make_covers.py` — pixel-art replacement covers; `tools/check_pages.py` — headless Chrome checks (390 and 1280px, console errors, empty character art, battles)
- `img/source/` — source infographic (supplied by the user); `img/cover/` and `img/og/` — covers and share previews
- `docs/IMG_specs.md` — cover status; `docs/COVER_PROMPTS_lhopital_pixel.md` — image prompts for Genspark (14 covers + 12 explanatory images); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and verification records; `docs/PERSONA_REVIEW.md` — persona review results
- `cover_manifest.json` — link file for the cover and ontology status board

Written by Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · CEO, M-Robo Inc.

---

<a id="zh"></a>

# 洛必达教室 — 揭开 0/0 真面目的课

这是为了让对微分仍感到困惑的学生也能跟上而制作的**洛必达法则**研究室讲解系列。以 matharium「L'Hôpital's Rule」信息图和洛必达误用案例整理文章为基础，按 极限 → 0/0 → 斜率与导数 → 切线近似 → 洛必达法则 → 重复、∞/∞与变形 → 两本错题本 → 历史与AI 的顺序分为12章。每章采用不同的授课形式（1对1讨论、小组作业、计算对决、展示课、角色扮演、正反方辩论、小测验等）。

- 教授：博士 · 助教：果蝇研究员、算盘宝 · 学员：实习生西娅、实习生茉雅、助手小Haru、未公开 X1·X2·X3
- 第1组「分子组」西娅·小Haru·X1 / 第2组「分母组」茉雅·X2·X3（因为洛必达法则是分别对分子和分母求导的）

**直接查看：** https://adminmrobo.github.io/adminmrobo-lhopital_lab/（开启 GitHub Pages 后即可访问）

## 语言

本系列有韩语原版和6种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文网址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 章 | 标题 | 授课形式 | 核心问题 |
|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | 看起来像 0 ÷ 0 的式子，真正的值该怎么求？而这个方法又在什么时候会出错？ |
| 01 | [极限 — 无限接近与最终相等](01_limits.zh.html) | 开场讲解 + 小测验 | 不把x代入2，只让它不断靠近，能知道式子的值会趋向哪里吗？ |
| 02 | [0/0之谜 — 不确定的形式](02_zero_over_zero.zh.html) | 1对1讨论 | 分子和分母都趋向 0 的式子，为什么极限不能唯一确定？ |
| 03 | [重新理解斜率与导数](03_slope_derivative.zh.html) | 小组作业 | 曲线上“一个点”的斜率，只有一个点，怎么测量？ |
| 04 | [放大即为直线 — 切线与两个函数之比](04_tangent_ratio.zh.html) | 展示课 | 两个函数在同一点同时为0时，它们附近两个值之比为什么会等于“斜率之比”？ |
| 05 | [洛必达法则 — 分子分母分别求导](05_lhopital_rule.zh.html) | 计算对决 | 对于 0/0 或 ∞/∞ 形式的极限,什么时候可以分别对分子和分母求导再求极限? |
| 06 | [再求一次导 — 重复与停止](06_repeat_and_stop.zh.html) | 小组讨论 | 用洛必达求导后仍是0/0，该怎么办？什么时候该停止？ |
| 07 | [无穷大竞赛 — ∞/∞与增长速度](07_infinity_race.zh.html) | 计算对决 | 分子与分母都无限增大时，它们的比会趋向何处？洛必达在这里也能用吗？ |
| 08 | [变形后使用 — 0·∞、1^∞、∞−∞](08_other_forms.zh.html) | 角色扮演课 | 像0 × ∞或1^∞这样不是分数的不定式，怎样变形成能用洛必达的形式？ |
| 09 | [错题本① — 计算失误型](09_mistakes_calc.zh.html) | 正反方辩论 | 洛必达计算出错最常见的原因是什么？用什么习惯可以避免？ |
| 10 | [错题本② — 违反条件型](10_mistakes_conditions.zh.html) | 1对1讨论 | 0/0 也确认了，步骤也遵守了，洛必达为什么还会得出荒谬的结论？ |
| 11 | [历史与AI — 从伯努利的信到计算机](11_history_ai.zh.html) | 展示 + 问答 | 这条法则为什么以洛必达之名流传？而电脑和 AI 又如何处理「逼近时的值」？ |
| 12 | [综合 — 期末小测验与毕业报告](12_final_review.zh.html) | 小测验 + 毕业报告 | 遇到从未见过的极限题时，按怎样的顺序思考，才能正确使用洛必达法则而不出错？ |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | 经营无人机测速工厂、复利银行、AI评分室，亲手处理「趋近时的值」会怎样？ |

基础路线：01~07、09、11、12 → 实战练习场 · 进阶：08、10（每章的3个步骤均已折叠）

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 共用样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图像实验（`widgets.js` ← `assets/src/w1.js, w2.js`）、实战练习场（`practice.js`）、角色图（`sprites.js`）、知识索引·打包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`）
- `tools/make_covers.py` — 像素风替代封面，`tools/check_pages.py` — 无头Chrome检查（390·1280px、控制台错误、空角色图、对决）
- `img/source/` — 原始信息图（用户提供），`img/cover/`·`img/og/` — 封面与分享预览图
- `docs/IMG_specs.md` — 封面现状，`docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark 用图提示词（封面14 + 说明图12），`docs/WORK_NOTES.md` — 事实卡、原始资料修正、验算与验证记录，`docs/PERSONA_REVIEW.md` — 角色检查结果
- `cover_manifest.json` — 连接封面与本体现状看板的文件

撰文 · 安相善（https://adminmrobo.github.io/who_am_i/who_am_i.html）· M-Robo 公司 CEO

---

<a id="ja"></a>

# ロピタル教室 — 0/0の正体を明かす授業

微分がまだ混乱しやすい学生にもついてこられるように作った、**ロピタルの定理**の研究室解説シリーズです。matharium「L'Hôpital's Rule」インフォグラフィックとロピタルの誤用事例のまとめ記事を土台に、極限 → 0/0 → 傾きと微分 → 接線近似 → ロピタルの定理 → 繰り返し・∞/∞・作り替え → 間違いノート2冊 → 歴史とAI の順に12章へ分けました。各章は授業形式（1対1の討論、班ごとの課題、計算バトル、発表授業、ロールプレイ、賛否討論、小テストなど）を変えて進めます。

- 先生: 博士 · 助教: ショウジョウバエ研究員、アバボット · 受講生: インターンのシア、インターンのモア、助手のハル、未公開 X1・X2・X3
- 1班「分子班」シア・ハル・X1 / 2班「分母班」モア・X2・X3（ロピタルは分子と分母を別々に微分するからです）

**すぐ見る:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html （GitHub Pagesを有効にすると開けます）

## 言語

このシリーズは韓国語の原本と、外国語版6つで読めます。

- 選び方: 画面最上部のメニューにある🌐言語選択の箱、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版に移動します。翻訳版のURLから入った場合はそのまま開きます。
- URLの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形式です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 章 | タイトル | 授業形式 | 中心の問い |
|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | 0 ÷ 0のように見える式の本当の値は、どうやって求めるのだろうか？ そして、その方法はいつ間違えるのだろうか？ |
| 01 | [極限 — 近づくことと等しくなること](01_limits.ja.html) | 最初の講義 + 小テスト | xを2に「入れずに」近づけるだけで、式の値がどこへ向かうかわかるだろうか？ |
| 02 | [0/0のなぞ — 決まらない形](02_zero_over_zero.ja.html) | 1対1の討論 | 分子も0、分母も0へ向かう式の極限は、なぜ一つに決まらないのか？ |
| 03 | [傾きと微分を組み直す](03_slope_derivative.ja.html) | 班ごとの課題 | 曲線上の「一点」での傾きは、点が一つしかないのにどうやって測れるのか？ |
| 04 | [拡大すると直線 — 接線と2つの関数の比](04_tangent_ratio.ja.html) | 発表授業 | 二つの関数が同じ点で同時に 0 になるとき、その近くで二つの値の比はなぜ「傾きの比」と同じになるのか？ |
| 05 | [ロピタルの定理 — 上と下を別々に微分する](05_lhopital_rule.ja.html) | 計算バトル | 0/0や∞/∞の式の極限を、分子と分母を別々に微分して求めてよいのはいつだろうか？ |
| 06 | [もう一度微分 — 繰り返しと止めどき](06_repeat_and_stop.ja.html) | 班ごとの討論 | ロピタルで微分したのに、まだ0/0になったらどうする？ そしていつ止めるべきだろうか？ |
| 07 | [無限大の競争 — ∞/∞と伸びる速さ](07_infinity_race.ja.html) | 計算バトル | 分子と分母がともに果てしなく大きくなるとき、その比はどこへ向かうのか？ ロピタルはここでも使えるのか？ |
| 08 | [作り替えて書く — 0·∞, 1^∞, ∞−∞](08_other_forms.ja.html) | ロールプレイ授業 | 0 × ∞ や 1^∞ のように分数ではない不定形は、どうすればロピタルを使える形に変えられるか？ |
| 09 | [間違いノート① — 計算ミス型](09_mistakes_calc.ja.html) | 賛否討論 | ロピタルの計算が間違う最もよくある理由は何で、どんな習慣で防げるだろうか？ |
| 10 | [間違いノート② — 条件違反型](10_mistakes_conditions.ja.html) | 1対1の討論 | 0/0も確認し、手順も守ったのに、ロピタルが間違った結論を出すのはなぜ起きるのか？ |
| 11 | [歴史とAI — ベルヌーイの手紙からコンピュータまで](11_history_ai.ja.html) | 発表 + 質疑応答 | このルールはなぜロピタルの名前で呼ばれるのか? そして、コンピュータと AI は「近づいていく先の値」をどう扱うのか? |
| 12 | [総合 — 期末の小テストと卒業発表](12_final_review.ja.html) | 小テスト + 卒業発表 | 初めて見る極限の問題を受けたとき、どんな順序で考えれば、ロピタルを正しく使え、間違えずに済むでしょうか? |
| 最後の章 | [実践演習場](practice/index.ja.html) | シミュレーター | ドローン速度計工場 · 複利銀行 · AI採点室を運営しながら「近づくときの値」を直接扱うと？ |

基本コース: 01〜07, 09, 11, 12 → 実践演習場 · 応用: 08, 10（各章の3ステップは折りたたんであります）

## 構成

- `index.html`, `NN_*.html`, `practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザの保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1.js, w2.js`）、実践演習場（`practice.js`）、キャラクター画像（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）
- `tools/make_covers.py` — ピクセルアート代替の表紙、`tools/check_pages.py` — ヘッドレスChromeによる点検（390・1280px、コンソールエラー、空のキャラクター画像、対決）
- `img/source/` — 原資料のインフォグラフィック（ユーザー提供）、`img/cover/`・`img/og/` — 表紙と共有プレビュー
- `docs/IMG_specs.md` — 表紙の現状、`docs/COVER_PROMPTS_lhopital_pixel.md` — ジェンスパーク用の画像プロンプト（表紙14 + 説明画像12）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・検証の記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査の結果
- `cover_manifest.json` — 表紙・オントロジー現況ボードの接続ファイル

文 · アン・サンソン (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (株)M-Robo 代表

---

<a id="uz"></a>

# L'Hôpital darsxonasi — 0/0 sirini ochadigan dars

Hosila hali chalkash bo'lgan talabalar ham tushunishi uchun tayyorlangan **L'Hôpital teoremasi** bo'yicha ilmiy-tadqiqot seriyasi. matharium «L'Hôpital's Rule» infografikasi va L'Hôpital qoidasini noto'g'ri qo'llash bo'yicha matn asosida: limit → 0/0 → og'ish va hosila → urinma yaqinlashishi → L'Hôpital teoremasi → takrorlash, ∞/∞ va shaklni o'zgartirish → ikkita xatolar daftari → tarix va AI tartibida 12 bobga bo'lingan. Har bobda boshqacha dars shakli (1:1 munozara, guruh topshirig'i, hisoblash bellashuvi, taqdimot darsi, rolli o'yin, ha/yo'q munozarasi, viktorina va boshqalar) ishlatilgan.

- Doktor: Doktor · Yordamchilar: Meva pashshasi tadqiqotchisi, AbaBot · Talabalar: stajyor Sia, stajyor Moa, yordamchi Haru, nomalum X1·X2·X3
- 1-guruh «surat guruhi»: Sia·Haru·X1 / 2-guruh «maxraj guruhi»: Moa·X2·X3 (L'Hôpital surat va maxrajni alohida differensiallaydi)

**Bevosita ko'rish:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriyani koreys tilidagi asl nusxada va 6 ta tarjimada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreys tilidagi sahifaga birinchi marta kirsangiz va brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi sahifaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shilsa, o'sha tilda darhol ochiladi.
- Tarjima fayllari `nom.til_kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita ko'rish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita ko'rish](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Asosiy savol |
|---|---|---|---|
| 00 | [Oriyentatsiya](index.uz.html) | Oriyentatsiya | 0 ÷ 0 ko'rinishidagi ifodaning haqiqiy qiymatini qanday topamiz? Va bu usul qachon xato beradi? |
| 01 | [Limit — yaqinlashish va tenglashish](01_limits.uz.html) | Birinchi ma'ruza + test | x ni 2 ga «qo'ymasdan» yaqinlashtirsangiz ham, ifodaning qiymati qayerga intilishini bilish mumkinmi? |
| 02 | [0/0 topishmog'i — aniqlanmagan ko'rinish](02_zero_over_zero.uz.html) | 1:1 munozara | Surat ham, maxraj ham 0 ga intilsa, ifodaning limiti nega yagona bo'lib chiqmaydi? |
| 03 | [Og'ish va hosilani qayta tushunish](03_slope_derivative.uz.html) | Guruh topshirig'i | Egri chiziqdagi «bitta nuqta»da og'ishni, nuqta yagona bo'lsa, qanday o'lchash mumkin? |
| 04 | [Kattalashtirsang — to'g'ri chiziq: urinma va ikki funksiya nisbati](04_tangent_ratio.uz.html) | Taqdimot darsi | Ikki funksiya bir nuqtada bir vaqtda 0 bo'lganda, o'sha yaqinda ularning qiymatlari nisbati nega «og'ishlar nisbati»ga teng bo'ladi? |
| 05 | [L'Hôpital teoremasi — surat va maxrajni alohida differensiallash](05_lhopital_rule.uz.html) | Hisoblash bellashuvi | 0/0 yoki ∞/∞ ko'rinishdagi limitni surat va maxrajni alohida differensiallab hisoblash qachon mumkin? |
| 06 | [Yana bir marta differensiallash — takrorlash va to'xtash](06_repeat_and_stop.uz.html) | Guruh munozarasi | L'Hôpital bilan differensiallagandan keyin ham yana 0/0 chiqsa nima qilamiz? Qachon to'xtash kerak? |
| 07 | [Cheksizlik poygasi — ∞/∞ va o'sish tezligi](07_infinity_race.uz.html) | Hisoblash bellashuvi | Surat va maxraj ikkalasi cheksiz ortganda, ularning nisbati qayerga boradi? Bu yerda ham L'Hôpital ishlaydimi? |
| 08 | [Shaklini o'zgartirib yozish — 0·∞, 1^∞, ∞−∞](08_other_forms.uz.html) | Rolli o'yin darsi | 0 × ∞ yoki 1^∞ kabi kasr bo'lmagan aniqlanmagan ko'rinishlarni L'Hôpital qo'llanadigan shaklga qanday keltirish mumkin? |
| 09 | [Xatolar daftari ① — hisoblash xatolari](09_mistakes_calc.uz.html) | Ha/yo'q munozarasi | L'Hôpital hisobida eng ko'p uchraydigan xato sabablari qanday va ularni qanday odat bilan oldini olish mumkin? |
| 10 | [Xatolar daftari ② — shartlar buzilishi](10_mistakes_conditions.uz.html) | 1:1 munozara | 0/0 ekanini tekshirib, qadamlarni ham to'g'ri bajarsangiz ham, L'Hôpital nega noto'g'ri natija berishi mumkin? |
| 11 | [Tarix va AI — Bernulli xatidan kompyuterigacha](11_history_ai.uz.html) | Taqdimot + savol-javob | Bu qoida nega L'Hôpital nomi bilan ataladi? Kompyuter va AI «yaqinlashgandagi qiymat»ni qanday hal qiladi? |
| 12 | [Yakun — yakuniy test va bitiruv taqdimoti](12_final_review.uz.html) | Test + bitiruv taqdimoti | Ilgari ko'rilmagan limit masalasi berilganda, L'Hôpital'ni to'g'ri va xatosiz qo'llash uchun qanday tartibda fikrlash kerak? |
| Oxirgi bob | [Amaliy mashg'ulot xonasi](practice/index.uz.html) | Simulyator | Dron tezlik o'lchagich zavodi, murakkab foiz banki va AI baholash xonasini boshqarib, «yaqinlashgandagi qiymat»ni bevosita hal qilsak? |

Asosiy kurs: 01–07, 09, 11, 12 → amaliy mashg'ulot xonasi · Chuqur kurs: 08, 10 (har bobdagi 3-bosqich yig'ilgan holda)

## Tuzilma

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan yuklanadi, brauzer xotirasidan foydalanilmaydi)
- `assets/` — umumiy uslub (`lab.css`), personajlar, atamalar, viktorina va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1.js, w2.js`), amaliy mashg'ulot xonasi (`practice.js`), personaj rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar mazmuni ma'lumotlari, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`)
- `tools/make_covers.py` — piksel-art muqova zaxirasi, `tools/check_pages.py` — headless Chrome tekshiruvi (390·1280px, konsol xatolari, bo'sh personaj rasmlari, bellashuv)
- `img/source/` — asl infografika (foydalanuvchi taqdim etgan), `img/cover/`·`img/og/` — muqovalar va ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqovalar holati, `docs/COVER_PROMPTS_lhopital_pixel.md` — Genspark uchun rasm so'rovlari (muqova 14 + tushuntirish rasmi 12), `docs/WORK_NOTES.md` — faktlar kartasi, asl manbani tuzatish, tekshiruv va sinov yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi natijalari
- `cover_manifest.json` — muqovalar va onto-holat jadvali uchun bog'lovchi fayl

Muallif · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · M-Robo kompaniyasi rahbari

---

<a id="ru"></a>

# Кабинет Лопиталя — урок о сущности 0/0

Серия исследовательских разборов **правила Лопиталя**, рассчитанная даже на тех, кому производная пока непонятна. Основана на инфографике matharium «L'Hôpital's Rule» и статье о типичных ошибках применения правила Лопиталя. Разделена на 12 глав: пределы → 0/0 → наклон и производная → касательная и приближение → правило Лопиталя → повторение, ∞/∞ и преобразования → два разбора ошибок → история и ИИ. В каждой главе свой формат занятий (дискуссия 1 на 1, групповое задание, битва вычислений, доклад, ролевая игра, дебаты, квиз и др.).

- Доктор — учитель · Исследователь-дрозофила, АбаБот — ассистенты · Студенты: стажёры Сия и Моа, ассистент Хару, неизвестные X1·X2·X3
- 1 группа «числительная»: Сия, Хару, X1 / 2 группа «знаменательная»: Моа, X2, X3 (правило Лопиталя дифференцирует числитель и знаменатель отдельно)

**Открыть сразу:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Эта серия доступна на корейском языке (оригинал) и на шести иностранных языках.

- Как выбрать: в верхнем меню выберите окно 🌐 «Язык» или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, страница откроется сразу.
- Чтобы сразу открыть страницу на нужном языке, добавьте в конец адреса что-то вроде `?lang=en`.
- Файлы переводов имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятий | Ключевой вопрос |
|---|---|---|---|
| 00 | [Вводное занятие](index.ru.html) | Вводное занятие | Как найти истинное значение выражения, похожего на 0 ÷ 0? И когда этот способ даёт сбой? |
| 01 | [Пределы — приближение и совпадение](01_limits.ru.html) | Вводная лекция + короткий тест | Можно ли понять, к чему стремится значение выражения, если не подставлять x = 2, а только приближаться? |
| 02 | [Загадка 0/0 — неопределённый вид](02_zero_over_zero.ru.html) | Дискуссия 1 на 1 | Почему предел выражения, у которого и числитель, и знаменатель стремятся к нулю, не определяется однозначно? |
| 03 | [Наклон и производная заново](03_slope_derivative.ru.html) | Групповое задание | Как измерить наклон в «одной точке» кривой, если точка всего одна? |
| 04 | [Увеличиваем — прямая: касательная и отношение двух функций](04_tangent_ratio.ru.html) | Доклад | Если две функции одновременно обращаются в 0 в одной точке, почему отношение двух значений рядом с ней совпадает с «отношением наклонов»? |
| 05 | [Правило Лопиталя — дифференцируем числитель и знаменатель отдельно](05_lhopital_rule.ru.html) | Битва вычислений | Когда можно найти предел выражения вида 0/0 или ∞/∞, дифференцируя числитель и знаменатель по отдельности? |
| 06 | [Ещё одна производная — повторение и остановка](06_repeat_and_stop.ru.html) | Групповое обсуждение | Что делать, если после дифференцирования по Лопиталю снова получилось 0/0? И когда остановиться? |
| 07 | [Гонка бесконечностей — ∞/∞ и скорости роста](07_infinity_race.ru.html) | Битва вычислений | Что происходит, когда числитель и знаменатель оба бесконечно растут? Куда стремится отношение? Работает ли здесь Лопиталь? |
| 08 | [Преобразование к нужному виду — 0·∞, 1^∞, ∞−∞](08_other_forms.ru.html) | Ролевая игра | Как превратить неопределённости вроде 0 × ∞ или 1^∞, которые не являются дробями, в вид, где можно применить правило Лопиталя? |
| 09 | [Разбор ошибок ① — вычислительные ошибки](09_mistakes_calc.ru.html) | Дебаты «за и против» | Какая самая частая причина ошибок в вычислениях при применении правила Лопиталя и какой привычкой их можно избежать? |
| 10 | [Разбор ошибок ② — нарушение условий](10_mistakes_conditions.ru.html) | Дискуссия 1 на 1 | Даже если проверили 0/0 и соблюли процедуру, почему правило Лопиталя иногда выдаёт неверный результат? |
| 11 | [История и ИИ — от письма Бернулли до компьютеров](11_history_ai.ru.html) | Доклад + вопросы | Почему правило называется именем Лопиталя? И как компьютер и ИИ работают со значением «при приближении»? |
| 12 | [Итоги — финальный квиз и защита проекта](12_final_review.ru.html) | Квиз + защита проекта | Получив незнакомую задачу на предел, в каком порядке стоит рассуждать, чтобы правильно применить правило Лопиталя и не ошибиться? |
| Последняя глава | [Практический полигон](practice/index.ru.html) | Симулятор | Что будет, если управлять заводом измерения скорости дронов, банком сложных процентов и центром проверки ИИ, работая со значением «при приближении» на практике? |

Базовый курс: 01–07, 09, 11, 12 → практический полигон · Углублённый: 08, 10 (три шага в каждой главе свёрнуты)

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешние запросы только для шрифтов, хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, квизы и битвы (`lab.js`), рисунки-опыты (`widgets.js` ← `assets/src/w1.js, w2.js`), практический полигон (`practice.js`), рисунки персонажей (`sprites.js`), индекс знаний и пакет (`js/kgx.js`)
- `content/` — данные контента по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`)
- `tools/make_covers.py` — пиксель-арт обложки-заменители, `tools/check_pages.py` — проверка в headless Chrome (390·1280 px, ошибки консоли, пустые рисунки персонажей, битвы)
- `img/source/` — исходные инфографики (предоставлены пользователем), `img/cover/`·`img/og/` — обложки и превью для публикации
- `docs/IMG_specs.md` — статус обложек, `docs/COVER_PROMPTS_lhopital_pixel.md` — промпты для рисунков (14 обложек + 12 иллюстраций), `docs/WORK_NOTES.md` — карточки фактов, исправления исходного материала, проверки расчётов и журнал верификации, `docs/PERSONA_REVIEW.md` — результаты проверки персонажей
- `cover_manifest.json` — файл связи для статуса обложек и онтологии

Автор · Ан Сансун (https://adminmrobo.github.io/who_am_i/who_am_i.html) · генеральный директор M-Robo

---

<a id="vi"></a>

# Lớp L'Hôpital — Bài giảng làm rõ bản chất của 0/0

Đây là loạt bài giải thích trong phòng nghiên cứu về **định lý L'Hôpital**, được viết để cả những học viên còn chưa rõ về đạo hàm vẫn có thể theo kịp. Dựa trên infographic «L'Hôpital's Rule» của matharium và bài tổng hợp các ví dụ dùng sai quy tắc L'Hôpital, nội dung được chia thành 12 chương theo thứ tự: giới hạn → 0/0 → độ dốc và đạo hàm → xấp xỉ tiếp tuyến → định lý L'Hôpital → lặp, ∞/∞ và biến đổi → hai sổ lỗi → lịch sử và AI. Mỗi chương dùng một hình thức lớp học khác nhau (tranh luận 1:1, bài tập nhóm, đấu tính toán, thuyết trình, nhập vai, tranh luận đúng sai, kiểm tra ngắn, v.v.).

- Giảng viên: Tiến sĩ · Trợ giảng: Nhà nghiên cứu Ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, Bí mật X1·X2·X3
- Nhóm 1 «nhóm tử số» Sia·Haru·X1 / Nhóm 2 «nhóm mẫu số» Moa·X2·X3 (vì L'Hôpital lấy đạo hàm riêng tử và mẫu)

**Xem ngay:** https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html (mở khi bật GitHub Pages)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là một ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản dịch tương ứng. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/adminmrobo-lhopital_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp học | Câu hỏi cốt lõi |
|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | Làm sao tìm được giá trị thật của biểu thức trông như 0 ÷ 0? Và phương pháp đó khi nào thì sai? |
| 01 | [Giới hạn — tiến lại gần và tiến tới cùng một giá trị](01_limits.vi.html) | Bài giảng mở đầu + kiểm tra ngắn | Không cần thay x = 2 vào, chỉ cần tiến dần tới 2, liệu có biết giá trị của biểu thức sẽ đi về đâu không? |
| 02 | [Bài toán 0/0 — dạng không xác định](02_zero_over_zero.vi.html) | Tranh luận 1:1 | Vì sao giới hạn của biểu thức mà cả tử lẫn mẫu đều tiến về 0 không được xác định duy nhất? |
| 03 | [Nhìn lại độ dốc và đạo hàm](03_slope_derivative.vi.html) | Bài tập nhóm | Độ dốc tại «một điểm» trên đường cong — nếu chỉ có một điểm thì đo bằng cách nào? |
| 04 | [Phóng to thì thành đường thẳng — tiếp tuyến và tỉ số hai hàm số](04_tangent_ratio.vi.html) | Buổi thuyết trình | Khi hai hàm cùng bằng 0 tại một điểm, vì sao tỉ lệ giá trị gần đó lại bằng “tỉ lệ độ dốc”? |
| 05 | [Định lý L'Hôpital — lấy đạo hàm riêng tử và mẫu](05_lhopital_rule.vi.html) | Đấu tính toán | Khi nào thì có thể tính giới hạn của biểu thức dạng 0/0 hoặc ∞/∞ bằng cách đạo hàm riêng tử và mẫu? |
| 06 | [Lấy đạo hàm thêm lần nữa — lặp và dừng](06_repeat_and_stop.vi.html) | Tranh luận nhóm | Đã đạo hàm theo L'Hôpital mà vẫn 0/0 thì làm sao? Và khi nào thì nên dừng? |
| 07 | [Cuộc đua vô cực — ∞/∞ và tốc độ tăng trưởng](07_infinity_race.vi.html) | Đấu tính toán | Khi cả tử và mẫu đều tăng vô hạn, tỉ số của chúng sẽ đi về đâu? L'Hôpital có dùng được ở đây không? |
| 08 | [Biến đổi để dùng — 0·∞, 1^∞, ∞−∞](08_other_forms.vi.html) | Lớp nhập vai | Những dạng vô định không phải phân số như 0 × ∞ hay 1^∞ sẽ được biến đổi thế nào để áp dụng được L'Hôpital? |
| 09 | [Sổ lỗi ① — lỗi tính toán](09_mistakes_calc.vi.html) | Tranh luận đúng sai | Nguyên nhân phổ biến nhất khiến phép tính L'Hôpital sai là gì, và có thể phòng tránh bằng thói quen nào? |
| 10 | [Sổ lỗi ② — vi phạm điều kiện](10_mistakes_conditions.vi.html) | Tranh luận 1:1 | Dù đã kiểm tra 0/0 và làm đúng quy trình, vì sao L'Hôpital vẫn có thể cho kết luận sai? |
| 11 | [Lịch sử và AI — từ lá thư của Bernoulli đến máy tính](11_history_ai.vi.html) | Thuyết trình + hỏi đáp | Vì sao quy tắc này mang tên L'Hôpital? Và máy tính với AI xử lý "giá trị khi tiến gần" như thế nào? |
| 12 | [Tổng hợp — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](12_final_review.vi.html) | Kiểm tra ngắn + thuyết trình tốt nghiệp | Khi gặp một bài toán giới hạn lạ, nên suy nghĩ theo thứ tự nào để dùng L'Hôpital đúng và không sai? |
| Chương cuối | [Phòng luyện tập thực hành](practice/index.vi.html) | Mô phỏng | Nếu vận hành xưởng đo tốc độ drone, ngân hàng lãi kép và phòng chấm điểm AI để trực tiếp xử lý «giá trị khi tiến gần» thì sao? |

Lộ trình cơ bản: 01~07, 09, 11, 12 → phòng luyện tập thực hành · Nâng cao: 08, 10 (3 bước trong mỗi chương được gấp lại)

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đấu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1.js, w2.js`), phòng luyện tập (`practice.js`), tranh nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script lắp ráp (`python3 tools/build.py`)
- `tools/make_covers.py` — ảnh bìa pixel art thay thế, `tools/check_pages.py` — kiểm tra bằng Chrome không giao diện (390·1280px, lỗi console, tranh nhân vật trống, đấu)
- `img/source/` — infographic gốc (do người dùng cung cấp), `img/cover/`·`img/og/` — ảnh bìa và ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — hiện trạng ảnh bìa, `docs/COVER_PROMPTS_lhopital_pixel.md` — prompt vẽ cho Genspark (14 ảnh bìa + 12 hình minh họa), `docs/WORK_NOTES.md` — thẻ sự kiện·sửa tài liệu gốc·kiểm tra lại·ghi chép xác minh, `docs/PERSONA_REVIEW.md` — kết quả kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết cho bảng theo dõi ảnh bìa và ontology

Biên soạn · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · Giám đốc điều hành M-Robo

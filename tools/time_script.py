# © 2026 티쳐무 · 모든 권리 보유
# 발표 대본을 장마다 재어 시간표(<!-- 시간표 -->)와 ⏱ 줄을 다시 넣는다. 대본을 고친 뒤 다시 돌리면 된다.
#   PYTHONUTF8=1 python tools/time_script.py 대본/발표대본_한국어.md        (분당 270음절)
#   PYTHONUTF8=1 python tools/time_script.py 대본/발표대본_천천히.md 230    (말 빠르기를 정할 수 있다)
#   PYTHONUTF8=1 python tools/time_script.py 대본/Enmoo-Lee_Rainbow-Class_Script_EN.md   (영어 대본 — 분당 120낱말)
# 【 】 · [ ] 안은 세지 않고, ✂ 로 시작하는 문단(또는 문단 가운데 ✂ 뒤)은 「뺀 시간」 에서 뺀다.
# 장 제목이 「## Slide N · …」 이면 영어 대본으로 보고 낱말을 센다(한자는 두 글자를 한 낱말로).
import re, sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
EN = bool(re.search(r'(?m)^## Slide \d+ · ', s))
RATE = int(sys.argv[2]) if len(sys.argv) > 2 else (120 if EN else 270)  # 분당 낱말(영어) · 음절(한국어)
# 지난번에 넣은 시간 줄·표를 걷어 낸다(다시 돌려도 되게)
s = re.sub(r'\n⏱ [^\n]*\n', '\n', s)
s = re.sub(r'<!-- 시간표 -->.*?<!-- /시간표 -->', '<!-- 시간표 -->', s, flags=re.S)
def syl(t):
    t = re.sub(r'【[^】]*】', '', t)
    if EN:
        t = re.sub(r'\[[^\]]*\]', '', t)
        return len(re.findall(r"[A-Za-z0-9][A-Za-z0-9’'\-:,.]*", t)) + len(re.findall(r'[\u4e00-\u9fff]', t)) // 2
    return len(re.findall(r'[가-힣]', t))
def mmss(sec):
    sec = round(sec); return f'{sec // 60}:{sec % 60:02d}'
parts = re.split(r'(?m)^(## (?:\d+장|Slide \d+) · .*)$', s)
head, rest = parts[0], parts[1:]
rows, out, cum, cum_cut = [], [head], 0, 0
for i in range(0, len(rest), 2):
    title, body = rest[i], rest[i + 1]
    main = body.split('\n---\n')[0]
    paras = [x for x in main.split('\n\n') if x.strip()]
    full = sum(syl(x) for x in paras)
    cut = sum(syl(x) for x in paras if x.lstrip().startswith('✂'))
    # 문단 가운데의 ✂ (예: 「밥은 꼭… ✂ 빈속에…」) 는 그 뒤만 뺀다
    for x in paras:
        if not x.lstrip().startswith('✂') and '✂' in x:
            cut += syl(x.split('✂', 1)[1])
    t, tc = full / RATE * 60, (full - cut) / RATE * 60
    cum += t; cum_cut += tc
    rows.append((title[3:], full, t, cum, tc))
    if EN:
        out.append(title + f'\n\n⏱ about {mmss(t)} · total {mmss(cum)}' + (f' (without ✂ {mmss(tc)})' if cut else ''))
    else:
        out.append(title + f'\n\n⏱ 약 {mmss(t)} · 누적 {mmss(cum)}' + (f' (✂ 빼면 {mmss(tc)})' if cut else ''))
    out.append(body)
s = ''.join(out)
if EN:
    tbl = ['<!-- 시간표 -->', '', '## Timing', '',
           '| Slide | Words | Time | Running total | Without ✂ |', '|---|---:|---:|---:|---:|']
    for name, n, t, c, tc in rows:
        tbl.append(f'| {name} | {n} | {mmss(t)} | {mmss(c)} | {mmss(tc)} |')
    tbl += ['', f'- **Reading everything takes about {mmss(cum)}**; leaving out every ✂ paragraph, about **{mmss(cum_cut)}** ({RATE} words per minute).',
            '- Pauses, slide changes and audience reactions add one or two minutes.',
            '', '<!-- /시간표 -->']
    s = s.replace('<!-- 시간표 -->', '\n'.join(tbl), 1)
    open(p, 'w', encoding='utf-8', newline='').write(s)
    print(f'total {mmss(cum)}  cut {mmss(cum_cut)}')
    for name, n, t, c, tc in rows: print(f'{name:40} {n:4} {mmss(t):>5} {mmss(c):>6}')
    sys.exit(0)
tbl = ['<!-- 시간표 -->', '', '## 시간 배분', '',
       f'| 장 | 음절 | 시간 | 누적 | ✂ 뺀 시간 |', '|---|---:|---:|---:|---:|']
for name, n, t, c, tc in rows:
    tbl.append(f'| {name} | {n} | {mmss(t)} | {mmss(c)} | {mmss(tc)} |')
tbl += ['', f'- **모두 읽으면 약 {mmss(cum)}**, ✂ 문단을 모두 빼면 약 **{mmss(cum_cut)}** (분당 {RATE}음절).',
        '- 쉼 · 화면 넘김 · 청중 반응에 1~2분이 더 듭니다. 질문 시간을 두려면 ✂ 를 몇 개 빼서 맞추세요.',
        '- **통역을 이어서(순차 통역) 하면** 한국어 시간이 거의 두 배가 됩니다 — 그때는 ✂ 를 모두 빼고도 더 줄인 판이 필요합니다(아래 「통역이 붙을 때」).',
        '', '<!-- /시간표 -->']
s = s.replace('<!-- 시간표 -->', '\n'.join(tbl), 1)
open(p, 'w', encoding='utf-8', newline='').write(s)
print(f'total {mmss(cum)}  cut {mmss(cum_cut)}')
for name, n, t, c, tc in rows: print(f'{name:28} {n:4} {mmss(t):>5} {mmss(c):>6}')

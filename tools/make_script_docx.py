# © 2026 티쳐무 · 모든 권리 보유
# 발표 대본(마크다운)을 소리 내어 읽기 좋은 워드 파일(.docx)로 바꾼다.
#
#   PYTHONUTF8=1 python tools/make_script_docx.py                      ← 대본/ 의 두 대본을 모두
#   PYTHONUTF8=1 python tools/make_script_docx.py 대본/발표대본_천천히.md  ← 하나만
#
# 같은 폴더에 같은 이름의 .docx 를 만든다(대본/ 은 깃에 올리지 않는다).
# 대본의 표시를 이렇게 옮긴다 —
#   ## N장 · 제목  → 제목 2(워드 탐색 창에 장 목록이 뜬다) + 오른쪽 끝에 시간(⏱ 줄)
#   (영어 대본은 ## Slide N · 제목 · [안내] · (pause) — 글꼴 Segoe UI, 언어 en-US)
#   【 】          → 작은 회색 글씨(읽지 않는 안내)
#   (쉼)           → 굵은 주황 글씨
#   ✂ 로 시작하는 문단 → 왼쪽에 점선 · 회색 글씨(빼도 되는 문단)
#   **굵게** · 표 · 「- 」 목록
# python-docx 만 쓴다(앱의 npm 의존성으로 넣지 않는다).

import re
import sys
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK, WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

FONT = '맑은 고딕'      # 한글 · 한자
LATIN = FONT          # 로마자 — 영어 대본은 build() 가 Segoe UI 로 바꾼다
LANG = 'ko-KR'        # 글자 언어 — 영어 대본은 en-US
INK = RGBColor(0x1F, 0x23, 0x2E)
GRAY = RGBColor(0x7A, 0x80, 0x8C)
PAUSE = RGBColor(0xC2, 0x5A, 0x00)
NAVY = RGBColor(0x22, 0x2F, 0x86)
# 색깔 장 제목 앞의 네모 — src/style.css 의 --red … --violet 과 같은 값
RAINBOW = {'Red': 'E53935', 'Orange': 'EF6C00', 'Yellow': 'F7C600', 'Green': '2E9D48',
           'Blue': '1E78DC', 'Indigo': '3446B0', 'Violet': '8A2BC2',
           '빨강': 'E53935', '주황': 'EF6C00', '노랑': 'F7C600', '초록': '2E9D48',
           '파랑': '1E78DC', '남색': '3446B0', '보라': '8A2BC2'}
PAGE_W, MARGIN_LR = 21.0, 2.2
TEXT_W = PAGE_W - 2 * MARGIN_LR


def set_font(target, size=None, bold=None, color=None):
    """글꼴을 정한다. 한글은 rFonts 의 eastAsia 를 따로 지정해야 먹는다(테마 글꼴도 지운다)."""
    font = target.font
    font.name = LATIN
    if size is not None:
        font.size = Pt(size)
    if bold is not None:
        font.bold = bold
    if color is not None:
        font.color.rgb = color
    rpr = target.element.get_or_add_rPr()
    rfonts = rpr.find(qn('w:rFonts'))
    if rfonts is None:
        rfonts = OxmlElement('w:rFonts')
        rpr.insert(0, rfonts)
    for k in ('ascii', 'hAnsi', 'cs'):
        rfonts.set(qn(f'w:{k}'), LATIN)
    rfonts.set(qn('w:eastAsia'), FONT)
    for k in ('asciiTheme', 'hAnsiTheme', 'eastAsiaTheme', 'cstheme'):
        rfonts.attrib.pop(qn(f'w:{k}'), None)
    # 언어를 한국어로 — 영어로 두면 한글을 낱자에서 끊는다(어절 단위로 끊기게)
    lang = rpr.find(qn('w:lang'))
    if lang is None:
        lang = OxmlElement('w:lang')
        rpr.append(lang)
    lang.set(qn('w:val'), LANG)
    lang.set(qn('w:eastAsia'), 'ko-KR')


def para_border(p, side, color, sz=12, val='single', space=8):
    ppr = p._p.get_or_add_pPr()
    bdr = ppr.find(qn('w:pBdr'))
    if bdr is None:
        bdr = OxmlElement('w:pBdr')
        ppr.append(bdr)
    el = OxmlElement(f'w:{side}')
    el.set(qn('w:val'), val)
    el.set(qn('w:sz'), str(sz))
    el.set(qn('w:space'), str(space))
    el.set(qn('w:color'), color)
    bdr.append(el)


def shade(cell, fill):
    tcpr = cell._tc.get_or_add_tcPr()
    sh = OxmlElement('w:shd')
    sh.set(qn('w:val'), 'clear')
    sh.set(qn('w:color'), 'auto')
    sh.set(qn('w:fill'), fill)
    tcpr.append(sh)


def add_field(p, instr):
    """쪽 번호 같은 필드(PAGE · NUMPAGES)."""
    fld = OxmlElement('w:fldSimple')
    fld.set(qn('w:instr'), instr)
    r = OxmlElement('w:r')
    t = OxmlElement('w:t')
    t.text = '1'
    r.append(t)
    fld.append(r)
    p._p.append(fld)


def styles(doc):
    st = doc.styles
    normal = st['Normal']
    set_font(normal, 11, color=INK)
    normal.paragraph_format.space_after = Pt(4)
    normal.paragraph_format.line_spacing = 1.3

    h1 = st['Heading 1']
    set_font(h1, 19, True, INK)
    h1.paragraph_format.space_before = Pt(0)
    h1.paragraph_format.space_after = Pt(8)
    h1.paragraph_format.keep_with_next = True

    h2 = st['Heading 2']
    set_font(h2, 14, True, NAVY)
    h2.paragraph_format.space_before = Pt(18)
    h2.paragraph_format.space_after = Pt(6)
    h2.paragraph_format.keep_with_next = True
    h2.paragraph_format.tab_stops.add_tab_stop(Cm(TEXT_W), WD_TAB_ALIGNMENT.RIGHT)

    lb = st['List Bullet']
    set_font(lb, 11, color=INK)
    lb.paragraph_format.space_after = Pt(3)


INLINE = re.compile(r'(\*\*.+?\*\*|【[^】]*】|\[[^\]]*\]|\(쉼\)|\(pause\)|`[^`]*`)')


def add_inline(p, text, size, color=INK, bold=False):
    """한 줄 안의 **굵게** · 【안내】 · (쉼) 을 갈라 run 으로 넣는다."""
    for part in INLINE.split(text):
        if not part:
            continue
        if part.startswith('**') and part.endswith('**'):
            add_inline(p, part[2:-2], size, color, True)
            continue
        r = p.add_run()
        if part.startswith('【') or part.startswith('['):
            r.text = part
            set_font(r, size - 2.5, False, GRAY)
        elif part in ('(쉼)', '(pause)'):
            r.text = part
            set_font(r, size - 1, True, PAUSE)
        else:
            r.text = part.strip('`') if part.startswith('`') else part
            set_font(r, size, bold, color)


def add_table(doc, rows):
    """마크다운 표 → 워드 표. 둘째 줄의 ---: 는 오른쪽 맞춤."""
    head, align, body = rows[0], rows[1], rows[2:]
    right = [c.strip().endswith(':') for c in align]
    n = len(head)
    if n == 2:
        widths = [4.6, TEXT_W - 4.6]
    else:
        first = TEXT_W - 2.25 * (n - 1)
        widths = [first] + [2.25] * (n - 1)
    t = doc.add_table(rows=0, cols=n)
    t.style = 'Table Grid'
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    for i, row in enumerate([head] + body):
        cells = t.add_row().cells
        for j, txt in enumerate(row):
            c = cells[j]
            c.width = Cm(widths[j])
            p = c.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.1
            if right[j]:
                p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
            add_inline(p, txt.strip(), 9.5, INK, i == 0)
            if i == 0:
                shade(c, 'E8EBFA')
    # 첫 줄은 쪽이 넘어가도 다시 찍는다
    trpr = t.rows[0]._tr.get_or_add_trPr()
    th = OxmlElement('w:tblHeader')
    th.set(qn('w:val'), 'true')
    trpr.append(th)
    for col, w in zip(t.columns, widths):
        col.width = Cm(w)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)


def page_break(doc):
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)


def build(md_path: Path):
    global LATIN, LANG
    lines = md_path.read_text(encoding='utf-8').splitlines()
    title = next(l[2:].strip() for l in lines if l.startswith('# '))
    en = any(re.match(r'## Slide \d+ · ', l) for l in lines)
    LATIN, LANG = ('Segoe UI', 'en-US') if en else (FONT, 'ko-KR')
    short = '천천히 말하는 판' if '천천히' in md_path.stem else '긴 판'
    footer = ('The Seven-Colour Rainbow Class · Enmoo Lee · English script (draft)' if en
              else f'일곱 빛깔 무지개 학급 · 발표 대본({short})')

    doc = Document()
    sec = doc.sections[0]
    sec.page_width, sec.page_height = Cm(21.0), Cm(29.7)
    sec.left_margin = sec.right_margin = Cm(MARGIN_LR)
    sec.top_margin, sec.bottom_margin = Cm(2.0), Cm(1.8)
    styles(doc)

    cp = doc.core_properties
    cp.title = title
    cp.author = cp.last_modified_by = '티쳐무'
    cp.comments = '© 2026 티쳐무 · 모든 권리 보유'

    # 아래쪽: 문서 이름 · 쪽 번호 · 저작권
    fp = sec.footer.paragraphs[0]
    fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = fp.add_run(f'{footer}   ·   ')
    set_font(r, 8.5, color=GRAY)
    add_field(fp, 'PAGE')
    r = fp.add_run(' / ')
    set_font(r, 8.5, color=GRAY)
    add_field(fp, 'NUMPAGES')
    r = fp.add_run('   ·   © 2026 티쳐무')
    set_font(r, 8.5, color=GRAY)
    for el in fp._p.iter(qn('w:fldSimple')):
        for rr in el.iter(qn('w:r')):
            rpr = OxmlElement('w:rPr')
            sz = OxmlElement('w:sz')
            sz.set(qn('w:val'), '17')
            col = OxmlElement('w:color')
            col.set(qn('w:val'), '7A808C')
            rpr.append(col)
            rpr.append(sz)
            rr.insert(0, rpr)

    in_slide = False       # 「N장」 절 안인가 — 본문 글씨를 크게
    seen_slide = False
    i = 0
    while i < len(lines):
        line = lines[i]
        s = line.strip()

        if s.startswith('<!--') or s == '---':
            i += 1
            continue

        if s.startswith('# '):
            main, _, sub = s[2:].partition(' (')
            p = doc.add_paragraph(style='Heading 1')
            add_inline(p, main, 19, INK, True)
            if sub:
                p.paragraph_format.space_after = Pt(2)
                p = doc.add_paragraph()
                add_inline(p, '(' + sub, 13, NAVY, True)
                p.paragraph_format.space_after = Pt(8)
            para_border(p, 'bottom', 'E53935', sz=18, space=6)
            i += 1
            continue

        if s.startswith('## '):
            text = s[3:].strip()
            m = re.match(r'(?:\d+장|Slide \d+) · (.*)', text)
            is_slide = bool(m)
            if is_slide and not seen_slide:
                page_break(doc)       # 대본 본문은 새 쪽에서
                seen_slide = True
            if not is_slide and in_slide:
                page_break(doc)       # 뒤쪽 부록도 새 쪽에서
            if text.startswith('시간 배분') or text.startswith('Timing'):
                page_break(doc)       # 시간표는 한 쪽에 통째로
            in_slide = is_slide
            p = doc.add_paragraph(style='Heading 2')
            if is_slide:
                color = next((v for k, v in RAINBOW.items() if f' {k} —' in f' {m.group(1)}'), None)
                if color:
                    r = p.add_run('■ ')
                    set_font(r, 14, True, RGBColor.from_string(color))
                add_inline(p, text, 14, NAVY, True)
                # 바로 아래 ⏱ 줄을 제목 오른쪽 끝으로 올린다
                j = i + 1
                while j < len(lines) and not lines[j].strip():
                    j += 1
                if j < len(lines) and lines[j].strip().startswith('⏱'):
                    tm = lines[j].strip().lstrip('⏱').strip().replace('약 ', '').replace('about ', '')
                    r = p.add_run('\t' + tm)
                    set_font(r, 9.5, False, GRAY)
                    i = j
                para_border(p, 'bottom', 'D5D9E3', sz=6, space=3)
            else:
                add_inline(p, text, 14, NAVY, True)
            i += 1
            continue

        if s.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                rows.append(lines[i].strip().strip('|').split('|'))
                i += 1
            add_table(doc, rows)
            continue

        if s.startswith('- '):
            p = doc.add_paragraph(style='List Bullet')
            add_inline(p, s[2:], 11)
            i += 1
            continue

        if not s:
            i += 1
            continue

        # 보통 문단 — 마크다운처럼 빈 줄까지 이어 붙인다
        buf = [s]
        i += 1
        while i < len(lines) and lines[i].strip() and not re.match(r'\s*(#|\||- |---|<!--)', lines[i]):
            buf.append(lines[i].strip())
            i += 1
        text = ' '.join(buf)
        p = doc.add_paragraph()
        pf = p.paragraph_format
        if in_slide:
            size = 13
            pf.line_spacing = 1.55
            pf.space_after = Pt(9)
            pf.keep_together = True
        else:
            size = 11
        if in_slide and text.startswith('✂'):
            # 빼도 되는 문단 — 왼쪽 점선과 흐린 글씨
            para_border(p, 'left', 'B9BEC9', sz=12, val='dashed', space=10)
            pf.left_indent = Cm(0.4)
            r = p.add_run('✂ optional  ' if en else '✂ 빼도 됨  ')
            set_font(r, 9, True, GRAY)
            add_inline(p, text.lstrip('✂').strip(), size, GRAY)
        else:
            add_inline(p, text, size)

    out = md_path.with_suffix('.docx')
    try:
        doc.save(out)
    except PermissionError:
        print(f'⚠ {out.name} 이 워드에 열려 있어 저장하지 못했습니다. 닫고 다시 돌려 주세요.')
        return None
    print(f'✓ {out}')
    return out


if __name__ == '__main__':
    root = Path(__file__).resolve().parent.parent
    targets = [Path(a) for a in sys.argv[1:]] or sorted((root / '대본').glob('*.md'))
    for t in targets:
        build(t if t.is_absolute() else Path.cwd() / t)

/*! 일곱 빛깔 무지개 학급 — 장 모양(레이아웃) (rainbow-class) · © 2026 티쳐무 · 모든 권리 보유
 *
 *  buildSlide(장, ctx) 가 1280×720 크기의 장 하나를 만든다.
 *  ctx = { lang, index, total, go(번호), still }
 *    lang 은 'ko' · 'en' · 'cjk'(한·中·日 병기 — 한국어 아래에 중국어·일본어가 함께 나온다)
 *    still 이 참이면 움직임·누르기를 끈 「정지 화면」(목차 썸네일·PDF 인쇄용)이다.
 */
import { h, s, L, rich, isPair } from './dom.js';
import { META, COLORS, MARKS, SLIDES } from './slides.js';
import { CJK } from './cjk.js';
import handoutUrl from './assets/handout-2024-p1.jpg';

/* ───────────────────────── 글자 넣기 (한·영 / 한·中·日) ───────────────────────── */
const isCjk = (ctx) => ctx.lang === 'cjk';
/** 한·中·日 모드의 바탕 언어는 한국어 */
const baseLang = (ctx) => (isCjk(ctx) ? 'ko' : ctx.lang);

/**
 * 화면에 넣을 글자 — 꾸밈(** == {{ }})을 풀어 돌려준다.
 * 한·中·日 모드면 한 덩어리 안에 세 줄: 한국어 / 그 아래 중국어 · 일본어(자리가 되면 나란히, 모자라면 두 줄).
 */
function T(x, ctx) {
  const text = L(x, baseLang(ctx));
  if (!isCjk(ctx) || !isPair(x) || !text) return rich(text);
  const tr = CJK[x.ko];
  if (!tr) return rich(text);   // 점검(npm run check)이 빠진 번역을 잡는다 — 화면에서는 한국어만
  // 앞에 띄운 칸(문서의 들여쓰기)은 묶음 전체의 왼쪽 여백으로 바꾼다 — 그래야 중국어·일본어 줄도 같이 들여 써진다
  const lead = x.ko.match(/^[\s\u3000]*/)[0];
  const indent = [...lead].reduce((n, ch) => n + (ch === '\u3000' ? 1 : 0.3), 0);
  return h('span', { class: 'tri', style: indent ? `margin-inline-start:${indent}em` : null },
    h('span', { class: 't-ko' }, rich(x.ko.slice(lead.length))),
    h('span', { class: 't-sub' },
      h('span', { class: 't-zh', lang: 'zh-Hant' }, rich(tr[0])),
      h('span', { class: 't-ja', lang: 'ja' }, rich(tr[1]))));
}
/** 속성(alt)·이어 붙이는 글자 — 한·中·日 모드면 한국어 */
const S = (x, ctx) => L(x, baseLang(ctx));
/** 괄호에 넣은 덧말 — 한·中·日 모드는 세 줄이라 괄호를 뺀다 */
const paren = (x, ctx) => (isCjk(ctx) ? T(x, ctx) : `(${S(x, ctx)})`);

/* 사진 칸 — src/assets/photos/<열쇠>.jpg (png·webp 도 된다) 를 넣으면 그 그림이 뜨고,
   아직 없으면 빨간 점선 칸이 뜬다. 파일만 넣으면 되고 코드는 고치지 않는다.
   빌드하면 그림도 dist/index.html 안으로 들어간다(발표장 인터넷이 끊겨도 보인다). */
const PHOTO_FILES = import.meta.glob('./assets/photos/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
const photoUrl = (key) => {
  const hit = Object.entries(PHOTO_FILES).find(([p]) => p.split('/').pop().replace(/\.[^.]+$/, '') === key);
  return hit ? hit[1] : null;
};

/** 사진 칸 하나 — ph = { key, label, caption? } */
function photoSlot(ph, ctx, cls = '') {
  const url = photoUrl(ph.key);
  const zoom = url && !ctx.still;
  return h('figure', { class: `photo ${cls}${url ? '' : ' empty'}` },
    url
      ? h('img', {
        src: url, alt: S(ph.label, ctx), class: zoom ? 'zoomable' : null,
        onclick: zoom ? (e) => {
          const box = e.currentTarget.closest('.slide');
          const z = h('div', { class: 'zoom photo-zoom', onclick: () => z.remove() }, h('img', { src: url, alt: '' }));
          box.append(z);
        } : null,
      })
      : h('div', { class: 'ph-empty' },
        h('div', { class: 'ph-ico' }, '📷'),
        h('div', { class: 'ph-label' }, ctx.lang === 'en' ? '[Photo] ' : '【사진】 ', T(ph.label, ctx)),
        h('div', { class: 'ph-path' }, `src/assets/photos/${ph.key}.jpg`)),
    ph.caption ? h('figcaption', null, T(ph.caption, ctx)) : null);
}

const colorOf = (key) => COLORS.find((c) => c.key === key);
const colorIndex = (key) => COLORS.findIndex((c) => c.key === key);

/* ───────────────────────── 무지개 반원 (SVG) ───────────────────────── */
/**
 * 일곱 띠의 반원. 바깥이 빨강, 안쪽이 보라(진짜 무지개 차례).
 * onPick 이 있으면 띠를 누를 수 있다.
 */
function rainbowArc({ width = 600, band = 34, inner = 52, onPick, active, cls = '' } = {}) {
  const R0 = inner + band * 7;           // 가장 바깥 반지름
  const W = R0 * 2 + 8;
  const H = R0 + 6;
  const cx = W / 2;
  const cy = R0 + 2;
  const svg = s('svg', { class: `arc ${cls}`, viewBox: `0 0 ${W} ${H}`, width, role: 'img', 'aria-label': 'rainbow' });
  COLORS.forEach((c, i) => {
    const R = R0 - band * i;
    const r = R - band;
    const d = `M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} L ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${cx - r} ${cy} Z`;
    const p = s('path', {
      d,
      class: `band band-${c.key}${active && active !== c.key ? ' dim' : ''}${onPick ? ' pickable' : ''}`,
      style: { animationDelay: `${i * 70}ms`, transformOrigin: `${cx}px ${cy}px` },
      onclick: onPick ? () => onPick(c.key) : null,
    });
    svg.append(p);
  });
  return svg;
}

/* ───────────────────────── 공통 조각 ───────────────────────── */
function head(sl, ctx, extra) {
  return h('header', { class: 'sl-head' },
    sl.section ? h('div', { class: 'kicker' }, T(sl.section, ctx)) : null,
    h('h2', { class: 'sl-title' }, T(sl.title, ctx)),
    extra || null);
}

/** 장 아래 띠 — 발표자 · 무지개 진행 · 쪽 번호 · 저작권 */
function foot(sl, ctx) {
  const cur = sl.color || null;
  return h('footer', { class: 'sl-foot' },
    h('span', { class: 'f-left' }, `${S(META.presenter, ctx)} · ${S(META.title, ctx)}`),
    h('span', { class: 'f-dots' }, COLORS.map((c) =>
      h('i', { class: `dot dot-${c.key}${cur === c.key ? ' on' : ''}` }))),
    h('span', { class: 'f-right' },
      h('span', { class: 'f-copy' }, '© 2026 티쳐무'),
      h('b', null, `${ctx.index + 1}`), ` / ${ctx.total}`));
}

/** 계획안의 ♥·★ 표시를 글로 풀어 단 꼬리표 — 표시가 없는 항목은 꼬리표도 없다 */
function markTag(m, ctx) {
  const info = MARKS[m];
  if (!info) return null;
  return h('span', { class: `mtag ${info.kind}${info.key ? ' key' : ''}` },
    info.kind === 'star' ? '★ ' : '♥ ', T(info.label, ctx));
}

/* ───────────────────────── 장 모양들 ───────────────────────── */
const LAYOUTS = {
  /* 표지 */
  title(sl, ctx) {
    const { lang } = ctx;
    const other = lang === 'en' ? 'ko' : 'en';
    const confName = S(META.conference, ctx), confDate = S(META.date, ctx);
    const conf = confName || confDate;
    let confBox;
    if (!conf) {
      confBox = h('div', { class: 'conf todo' }, lang === 'en'
        ? '[To add] Conference name · date — src/slides.js › META'
        : '【확인】 학회 이름 · 날짜 — src/slides.js 의 META 에 적어 주세요');
    } else if (isCjk(ctx)) {
      // 한·中·日 — 세 줄짜리 덩어리라 「 · 」 로 나누지 않는다
      confBox = h('div', { class: 'conf' },
        confName ? h('div', { class: 'conf-name' }, T(META.conference, ctx)) : null,
        confDate && h('div', { class: 'conf-date' }, T(META.date, ctx)));
    } else {
      // 「 · 」 마다 한 줄씩 + 날짜 (오른쪽 무지개에 닿지 않게). 한자는 rich 가 대만 글꼴로
      confBox = h('div', { class: 'conf' },
        confName ? confName.split(' · ').map((part) => h('div', { class: 'conf-name' }, rich(part))) : null,
        confDate && h('div', { class: 'conf-date' }, confDate));
    }
    return [
      h('div', { class: 'title-arc' }, rainbowArc({ width: 760 })),
      h('div', { class: 'title-wrap' },
        h('div', { class: 'kicker big' }, T(sl.kicker, ctx)),
        h('h1', { class: 'title' }, T(META.title, ctx)),
        h('p', { class: 'subtitle' }, T(META.subtitle, ctx)),
        h('div', { class: 'presenter' },
          h('b', null, T(META.presenter, ctx)),
          isCjk(ctx) ? null : h('span', { class: 'p-other' }, L(META.presenter, other))),
        h('div', { class: 'role' }, T(META.role, ctx)),
        confBox),
      h('div', { class: 'title-copy' }, '© 2026 티쳐무 · All rights reserved'),
    ];
  },

  /* 제가 근무하는 학교 — 아주 짧은 소개 */
  school(sl, ctx) {
    const other = ctx.lang === 'en' ? 'ko' : 'en';
    return [
      head(sl, ctx),
      h('div', { class: 'sc' },
        h('div', { class: 'sc-id pop' },
          h('div', { class: 'sc-name' }, T(sl.name, ctx)),
          isCjk(ctx) ? null : h('div', { class: 'sc-name2' }, L(sl.name, other)),
          h('div', { class: 'sc-where' }, h('span', { class: 'emo', 'aria-hidden': 'true' }, '📍 '), T(sl.where, ctx)),
          h('div', { class: 'sc-me' }, h('span', { class: 'emo', 'aria-hidden': 'true' }, '🧑‍🏫 '), T(sl.me, ctx))),
        h('ul', { class: 'sc-facts' }, sl.facts.map((f, i) => h('li', { class: 'sc-fact pop', style: { animationDelay: `${150 + i * 90}ms` } },
          h('span', { class: 'emo', 'aria-hidden': 'true' }, f.icon),
          h('div', null, h('b', null, T(f.head, ctx)), h('span', { class: 'sc-sub' }, T(f.sub, ctx))))))),
      h('p', { class: 'sc-note' }, T(sl.note, ctx)),
    ];
  },

  /* 여는 질문 — 거대한 변화 앞에서, 더욱 중요해지는 가치 */
  question(sl, ctx) {
    return [
      head(sl, ctx),
      h('div', { class: 'qn' },
        h('div', { class: 'qn-changes' }, sl.changes.map((c, i) => h('span', { class: 'qn-chg pop', style: { animationDelay: `${i * 120}ms` } },
          h('span', { class: 'emo', 'aria-hidden': 'true' }, c.icon), T(c.text, ctx)))),
        h('p', { class: 'qn-q pop', style: { animationDelay: '260ms' } }, T(sl.question, ctx)),
        h('div', { class: 'qn-ans' },
          h('div', { class: 'qn-ans-h' }, '🧭 ', T(sl.answerHead, ctx)),
          h('ul', { class: 'qn-vals' }, sl.values.map((v, i) => h('li', { class: `qn-val pop c-${v.color}`, style: { animationDelay: `${700 + i * 120}ms` } },
            h('span', { class: 'emo', 'aria-hidden': 'true' }, v.icon),
            h('b', null, T(v.word, ctx))))))),
    ];
  },

  /* 지식과 입시에서, 삶의 교육으로 */
  life(sl, ctx) {
    const box = (b, cls, delay) => h('div', { class: `lf-box ${cls} pop`, style: { animationDelay: `${delay}ms` } },
      h('span', { class: 'emo', 'aria-hidden': 'true' }, b.icon), h('b', null, T(b.head, ctx)));
    return [
      head(sl, ctx),
      h('div', { class: 'lf-main' },
        h('div', { class: 'lf-shift' }, box(sl.from, 'from', 0), h('div', { class: 'lf-arrow', 'aria-hidden': 'true' }, '→'), box(sl.to, 'to', 220)),
        h('div', { class: 'lf-needs' },
          h('div', { class: 'lf-needs-h' }, T(sl.needsHead, ctx)),
          h('ul', null, sl.needs.map((n, i) => h('li', { class: 'lf-need pop', style: { animationDelay: `${420 + i * 100}ms` } },
            h('span', { class: 'emo', 'aria-hidden': 'true' }, n.icon),
            h('div', null, h('b', null, T(n.head, ctx)), h('div', { class: 'lf-need-s' }, T(n.body, ctx)))))))),
      h('p', { class: 'lf-honest' }, T(sl.honest, ctx)),
    ];
  },

  /* 담임은 성적만 보지 않습니다 — 일곱 빛깔 가운데 공부는 한 빛깔 */
  whole(sl, ctx) {
    return [
      head(sl, ctx, h('p', { class: 'lead' }, T(sl.lead, ctx))),
      h('ul', { class: 'wh-band' }, sl.aspects.map((a, i) => h('li', { class: `wh-seg pop c-${a.color}${a.here ? ' here' : ''}`, style: { animationDelay: `${i * 70}ms` } },
        a.here ? h('span', { class: 'wh-here' }, T(sl.hereTag, ctx)) : null,
        h('span', { class: 'emo', 'aria-hidden': 'true' }, a.icon),
        h('b', null, T(a.text, ctx))))),
      h('div', { class: 'grid2 wh-out' }, sl.outcomes.map((o, i) => h('div', { class: 'card pop', style: { animationDelay: `${600 + i * 120}ms` } },
        h('div', { class: 'wh-ico emo', 'aria-hidden': 'true' }, o.icon),
        h('div', null, h('h3', null, T(o.head, ctx)), h('p', null, T(o.body, ctx)))))),
    ];
  },

  /* 제가 맡아 온 반 */
  journey(sl, ctx) {
    return [
      head(sl, ctx, h('p', { class: 'lead' }, T(sl.lead, ctx))),
      h('div', { class: 'journey' },
        h('div', { class: 'j-line' }),
        sl.items.map((it, i) => h('div', { class: `j-card${it.rainbow ? ' rainbow' : ''}`, style: { animationDelay: `${i * 120}ms` } },
          h('div', { class: 'j-year' }, it.year),
          h('div', { class: 'j-cls' }, T(it.cls, ctx)),
          h('div', { class: 'j-name' }, T(it.name, ctx)),
          h('div', { class: 'j-form' }, it.rainbow ? '🌈 ' : '📋 ', T(it.form, ctx))))),
      h('p', { class: 'note-line' }, T(sl.foot, ctx)),
    ];
  },

  /* 한국 고등학교의 담임 */
  context(sl, ctx) {
    return [
      head(sl, ctx, h('div', { class: 'tag' }, T(sl.tag, ctx))),
      h('div', { class: 'grid2' }, sl.cards.map((c, i) => h('div', { class: 'card pop', style: { animationDelay: `${i * 90}ms` } },
        h('div', { class: 'c-icon' }, c.icon),
        h('div', null,
          h('h3', null, T(c.head, ctx)),
          h('p', null, T(c.body, ctx)))))),
      h('div', { class: 'punch' }, T(sl.punch, ctx)),
    ];
  },

  /* 규칙은 그대로, 틀을 바꾸다 */
  frame(sl, ctx) {
    const chips = h('div', { class: 'chips' }, sl.questions.map((q) => h('span', { class: 'chip' }, T(q, ctx))));
    const table = h('div', { class: 'mini-table' },
      h('div', { class: 'doc-head' }, T(sl.after.head, ctx)),
      COLORS.map((c, i) => h('div', { class: 'mt-row', style: { animationDelay: `${300 + i * 70}ms` } },
        h('span', { class: `mt-sw sw-${c.key}` }, T(c.name, ctx)),
        h('span', { class: 'mt-m' }, T(c.meaning, ctx)))));
    return [
      head(sl, ctx),
      h('div', { class: 'frame' },
        h('div', { class: 'doc' },
          h('div', { class: 'doc-head' }, T(sl.before.head, ctx)),
          sl.before.lines.map((ln) => h('div', { class: 'doc-line' }, T(ln, ctx))),
          h('div', { class: 'doc-more' }, '…')),
        h('div', { class: 'frame-arrow' }, '→'),
        table),
      h('p', { class: 'caption' }, T(sl.caption, ctx)),
      chips,
    ];
  },

  /* 이름에 담은 말놀이 */
  naming(sl, ctx) {
    let n = 0;
    const phrase = h('span', { class: 'phrase', lang: 'ko' },
      sl.phrase.map(([txt, on]) => {
        if (!on) return h('span', { class: 'ph' }, txt);
        const k = n++;
        return h('span', { class: `ph-hl k${k}`, style: { animationDelay: `${400 + k * 350}ms` } }, txt);
      }));
    const wrap = h('div', { class: 'naming' },
      h('div', { class: 'ph-box' },
        h('div', { class: 'ph-wrap' }, '♥ 일곱 빛깔 ', phrase, ' ♥'),
        h('div', { class: 'gloss' }, T(sl.gloss, ctx))),
      h('div', { class: 'result', style: { animationDelay: '1500ms' } }, T(sl.result, ctx)),
      h('div', { class: 'also' },
        h('div', { class: 'also-head' }, T(sl.also.head, ctx)),
        h('div', { class: 'also-text' }, T(sl.also.text, ctx)),
        h('div', { class: 'also-note' }, T(sl.also.note, ctx))));
    if (!ctx.still) {
      wrap.append(h('button', {
        class: 'replay', type: 'button', title: ctx.lang === 'en' ? 'Replay' : '다시 보기',
        onclick: () => { const box = wrap.closest('.slide'); box.classList.remove('anim'); void box.offsetWidth; box.classList.add('anim'); },
      }, '↻'));
    }
    return [head(sl, ctx), wrap];
  },

  /* 학급 운영 방침 — 나 → 상대 → 세상, 원이 한 겹씩 넓어진다 */
  principles(sl, ctx) {
    const tones = ['red', 'yellow', 'blue'];
    // 동그라미 아이콘: 가운데 점(나) 둘레에 고리가 하나씩 늘어난다
    const rings = (n) => s('svg', { class: 'pr-rings', viewBox: '0 0 72 72', 'aria-hidden': 'true' },
      s('circle', { cx: 36, cy: 36, r: 6, class: 'dot' }),
      [13, 23, 33].slice(0, n).map((r) => s('circle', { cx: 36, cy: 36, r, class: 'ring' })));
    const cards = sl.items.map((it, i) => h('li', { class: `pr c-${tones[i]}`, style: { animationDelay: `${i * 220}ms` } },
      h('div', { class: 'pr-top' },
        rings(i + 1),
        h('div', { class: 'pr-scope' }, h('span', { class: 'pr-n' }, String(i + 1)), T(it.scope, ctx))),
      h('p', { class: 'pr-t' }, T(it.text, ctx)),
      it.hanja ? h('div', { class: 'pr-key' },
        h('span', { class: 'pr-hanja zh', lang: 'zh-Hant' }, it.hanja),
        h('span', { class: 'pr-gloss' }, T(it.gloss, ctx)),
        it.aside ? h('span', { class: 'pr-aside' }, T(it.aside, ctx)) : null) : null));
    const flow = [];
    cards.forEach((c, i) => {
      if (i) flow.push(h('li', { class: 'pr-arrow', 'aria-hidden': 'true' }, '→'));
      flow.push(c);
    });
    return [
      head(sl, ctx, sl.badge ? h('div', { class: 'badge' }, '✓ ', T(sl.badge, ctx)) : null),
      h('p', { class: 'lead' }, T(sl.lead, ctx)),
      h('ol', { class: 'principles' }, flow),
      h('p', { class: 'note-line center' }, T(sl.foot, ctx)),
    ];
  },

  /* 역지사지를 가르친 방법 — 학급 설문 → 훈화 자료 → 여러 전통의 황금률 */
  golden(sl, ctx) {
    const flow = [];
    sl.flow.forEach((f, i) => {
      if (i) flow.push(h('span', { class: 'gd-arrow', 'aria-hidden': 'true' }, '→'));
      flow.push(h('span', { class: 'gd-step' }, h('b', null, String(i + 1)), T(f, ctx)));
    });
    return [
      head(sl, ctx),
      // 흐름(3월 가이드라인 → 돌아보기 → 모난 모습 → 황금률)은 사진 칸까지 가로질러 한 줄로
      h('div', { class: 'gd-flow' }, flow),
      h('div', { class: 'gd' },
        // 왼쪽 사진 칸 — 위: 3월 학급 가이드라인, 아래: 10월 훈화 자료
        h('div', { class: 'gd-photos' }, (sl.photos || [sl.photo]).map((ph, i) => photoSlot(ph, ctx, `gd-photo gd-photo-${i}`))),
        h('div', { class: 'gd-main' },
          h('div', { class: 'gd-head' }, T(sl.rulesHead, ctx)),
          h('ul', { class: 'gd-rules' }, sl.rules.map((r, i) => h('li', {
            class: `gd-rule pop${r.key ? ' key' : ''}`, style: { animationDelay: `${200 + i * 80}ms` },
          },
          h('div', { class: 'gd-trad' }, T(r.trad, ctx)),
          r.zh ? h('div', { class: 'gd-zh zh', lang: 'zh-Hant' }, r.zh) : null,
          h('p', { class: 'gd-text' }, T(r.text, ctx)),
          h('div', { class: 'gd-src' }, T(r.src, ctx))))),
          h('blockquote', { class: 'gd-quote' }, T(sl.quote, ctx)))),
    ];
  },

  /* 일곱 빛깔 한눈에 */
  overview(sl, ctx) {
    const jump = (key) => {
      const i = SLIDES.findIndex((x) => x.layout === 'color' && x.color === key);
      if (i >= 0 && ctx.go) ctx.go(i);
    };
    return [
      head(sl, ctx, h('p', { class: 'lead' }, T(sl.lead, ctx))),
      h('div', { class: 'ov' },
        h('div', { class: 'ov-arc' }, rainbowArc({ width: 520, onPick: ctx.still ? null : jump })),
        h('div', { class: 'ov-cards' }, COLORS.map((c, i) => h(ctx.still ? 'div' : 'button', {
          class: `ov-card c-${c.key}`, type: ctx.still ? null : 'button',
          style: { animationDelay: `${500 + i * 60}ms` },
          onclick: ctx.still ? null : () => jump(c.key),
        },
        h('span', { class: 'ov-name' }, T(c.name, ctx)),
        h('span', { class: 'ov-m' }, T(c.meaning, ctx)),
        c.sub ? h('span', { class: 'ov-sub' }, paren(c.sub, ctx)) : null)))),
      // ♥★ 범례는 뺐다(2026-12-14) — 색깔 장의 꼬리표가 글로 뜻을 말해 준다
      ctx.still ? null : h('div', { class: 'legend' }, h('span', { class: 'lg hint' }, '👆 ', T(sl.hint, ctx))),
    ];
  },

  /* 색깔 한 장 */
  color(sl, ctx) {
    const other = ctx.lang === 'en' ? 'ko' : 'en';
    const n = colorIndex(sl.color) + 1;
    const side = h('aside', { class: 'c-side' },
      h('div', { class: 'c-n' }, `${n} / 7`),
      h('div', { class: 'c-name' }, T(sl.name, ctx)),
      isCjk(ctx) ? null : h('div', { class: 'c-other' }, L(sl.name, other)),
      h('div', { class: 'c-meaning' }, T(sl.meaning, ctx)),
      sl.sub ? h('div', { class: 'c-sub' }, paren(sl.sub, ctx)) : null,
      h('div', { class: 'c-spacer' }),
      extraBlock(sl, ctx));
    const items = h('ul', { class: `c-items n${sl.items.length}` }, sl.items.map((it, i) => h('li', { class: 'c-item', style: { animationDelay: `${150 + i * 90}ms` } },
      h('span', { class: 'c-icon', 'aria-hidden': 'true' }, it.icon),
      h('div', { class: 'c-txt' },
        h('h3', null, h('span', null, T(it.head, ctx)), markTag(it.mark, ctx)),
        h('p', null, T(it.body, ctx))))));
    // 사진이 있으면 항목 오른쪽에 사진 칸을 세로로 쌓는다(주황 — 학생들과 함께 정한 가이드라인)
    const photos = sl.photos ? h('div', { class: 'c-photos pop', style: { animationDelay: '450ms' } },
      sl.photosHead ? h('div', { class: 'c-photos-h' }, T(sl.photosHead, ctx)) : null,
      sl.photos.map((ph) => photoSlot(ph, ctx, 'c-photo'))) : null;
    const list = h('div', { class: `c-main${photos ? ' has-photos' : ''}` },
      h('div', { class: 'kicker' }, T(sl.section, ctx)),
      photos ? h('div', { class: 'c-body' }, items, photos) : items);
    return [h('div', { class: 'c-layout' }, side, list)];
  },

  /* 실제 배부 자료 */
  handout(sl, ctx) {
    const zoom = ctx.still ? null : h('div', { class: 'zoom', hidden: true, onclick: (e) => { e.currentTarget.hidden = true; } },
      h('img', { src: handoutUrl, alt: '' }));
    const img = h('img', {
      class: 'ho-img', src: handoutUrl, alt: S(sl.lead, ctx),
      onclick: zoom ? () => { zoom.hidden = false; zoom.scrollTop = 0; } : null,
    });
    return [
      head(sl, ctx),
      h('div', { class: 'ho' },
        h('div', { class: 'ho-pic' }, img, ctx.still ? null : h('div', { class: 'ho-zoom' }, '🔍 ', T(sl.zoom, ctx))),
        h('div', { class: 'ho-side' },
          h('p', { class: 'lead' }, T(sl.lead, ctx)),
          h('ol', { class: 'callouts' }, sl.callouts.map((c, i) => h('li', { style: { animationDelay: `${200 + i * 120}ms` } },
            h('span', { class: 'co-n' }, String(i + 1)), h('span', null, T(c, ctx))))),
          h('p', { class: 'note-line' }, T(sl.foot, ctx)))),
      zoom,
    ];
  },

  /* 학생들이 고른 한 단어 — 문집 「우리 반을 한 단어로 표현하자면?」 */
  voices(sl, ctx) {
    return [
      head(sl, ctx, h('p', { class: 'lead' }, T(sl.lead, ctx))),
      h('div', { class: 'vc' },
        h('div', { class: 'vc-main' },
          h('ul', { class: 'vc-cards' }, sl.featured.map((v, i) => h('li', {
            class: `vc-card pop c-${v.color}`, style: { animationDelay: `${i * 90}ms` },
          },
          h('div', { class: 'vc-word' }, T(v.word, ctx)),
          h('p', { class: 'vc-why' }, T(v.why, ctx))))),
          h('div', { class: 'vc-wall' },
            h('span', { class: 'vc-more' }, T(sl.moreHead, ctx)),
            sl.words.map((w) => h('span', { class: `vc-chip${w.fun ? ' fun' : ''}` }, T(w.word, ctx))))),
        h('div', { class: 'vc-side' }, sl.photos.map((ph) => photoSlot(ph, ctx, 'vc-photo')))),
      h('p', { class: 'vc-punch' }, T(sl.punch, ctx)),
    ];
  },

  /* 돌아보며 */
  reflection(sl, ctx) {
    return [
      head(sl, ctx),
      h('div', { class: 'grid2 tight' }, sl.points.map((p, i) => h('div', { class: 'card pop', style: { animationDelay: `${i * 90}ms` } },
        h('div', { class: 'c-icon' }, p.icon),
        h('div', null, h('h3', null, T(p.head, ctx)), h('p', null, T(p.body, ctx)))))),
      sl.voices
        ? h('div', { class: 'voices' }, sl.voices.map((v) => h('blockquote', null, T(v, ctx))))
        : (sl.todo ? h('div', { class: 'todo-box' }, T(sl.todo, ctx)) : null),
    ];
  },

  /* 여러분의 교실로 */
  adapt(sl, ctx) {
    return [
      head(sl, ctx),
      h('div', { class: 'adapt' },
        h('ol', { class: 'steps' }, sl.steps.map((st, i) => h('li', { style: { animationDelay: `${i * 140}ms` } },
          h('span', { class: 'st-n' }, String(i + 1)),
          h('div', null, h('h3', null, T(st.head, ctx)), h('p', null, T(st.body, ctx)))))),
        h('div', { class: 'quiz' },
          h('div', { class: 'quiz-head' }, T(sl.quiz.head, ctx)),
          h('div', { class: 'quiz-grid' }, sl.quiz.cards.map((c) => {
            const col = colorOf(c.a);
            return h(ctx.still ? 'div' : 'button', {
              class: `qcard`, type: ctx.still ? null : 'button',
              onclick: ctx.still ? null : (e) => e.currentTarget.classList.toggle('open'),
            },
            h('span', { class: 'q-front' }, T(c.q, ctx)),
            h('span', { class: `q-back sw-${c.a}` },
              h('b', null, T(col.name, ctx)),
              h('small', null, T(col.meaning, ctx))));
          })),
          ctx.still ? null : h('div', { class: 'quiz-hint' }, '👆 ', T(sl.quiz.hint, ctx)))),
    ];
  },

  /* 감사합니다 */
  thanks(sl, ctx) {
    return [
      h('div', { class: 'thanks-arc' }, rainbowArc({ width: 900 })),
      h('div', { class: 'thanks' },
        h('div', { class: 'big zh', lang: 'zh-Hant' }, sl.big),
        h('div', { class: 'thanks-sub' }, T(sl.sub, ctx)),
        h('div', { class: 'qa' }, T(sl.qa, ctx)),
        h('div', { class: 'presenter small' },
          h('b', null, S(META.presenter, ctx)), ' · ', S(META.role, ctx))),
      h('div', { class: 'title-copy' }, '© 2026 티쳐무 · All rights reserved'),
    ];
  },
};

/* 색깔 장 왼쪽 아래 — 명언 · 말 바꾸기 · 메시지 예시 · 말놀이 · 단톡방 */
function extraBlock(sl, ctx) {
  if (sl.reframe) {
    return h('div', { class: 'x-reframe' },
      h('div', { class: 'x-head' }, T(sl.reframe.head, ctx)),
      h('div', { class: 'x-from' }, T(sl.reframe.from, ctx)),
      h('div', { class: 'x-arrow' }, '↓'),
      h('div', { class: 'x-to' }, T(sl.reframe.to, ctx)));
  }
  if (sl.message) {
    return h('div', { class: 'x-msg' },
      h('div', { class: 'x-head' }, T(sl.message.head, ctx)),
      h('div', { class: 'x-steps' }, sl.message.steps.map((st, i) => [
        i ? h('span', { class: 'x-to-arrow' }, '→') : null,
        h('span', { class: 'x-step' }, T(st, ctx))])),
      h('div', { class: 'x-bubble' }, T(sl.message.sample, ctx)),
      h('div', { class: 'x-small' }, '✓ ', T(sl.message.note, ctx)));
  }
  if (sl.chat) {
    return h('div', { class: 'x-chat' },
      h('div', { class: 'x-head' }, T(sl.chat.head, ctx)),
      h('div', { class: 'x-bubble' }, T(sl.chat.msg, ctx),
        h('div', { class: 'x-react' }, ['♥', '♥', '♥', '♥'].map((x) => h('span', null, x)), h('em', null, ' ', T(sl.chat.react, ctx)))),
      h('div', { class: 'x-small' }, T(sl.chat.why, ctx)));
  }
  if (sl.pun) {
    return h('div', { class: 'x-pun' },
      h('div', { class: 'x-pun-big' }, '🚭 ', T(sl.pun.head, ctx)),
      h('div', { class: 'x-small' }, T(sl.pun.text, ctx)));
  }
  if (sl.quote) return h('blockquote', { class: 'x-quote' }, T(sl.quote, ctx));
  return null;
}

/* ───────────────────────── 한·中·日 — 넘치면 장을 통째로 조금 줄이기 ─────────────────────────
 * 세 언어를 겹쳐 쓰면 글이 두세 배가 된다. 장 모양마다 CSS 로 자리를 맞췄지만(style.css 「한·中·日」),
 * 그래도 넘치는 장은 본문 상자(.sl-body)를 1/배율만큼 크게 잡아 그 안에 배치한 뒤 통째로 배율만큼 줄인다.
 * 모양이 일그러지지 않고 글자만 고르게 작아진다. 배율은 장마다 한 번 재어 기억한다(글꼴이 다 들어오면 다시 잰다). */
const FIT_MIN = 0.7;
const FIT_STEP = 0.025;
const fitCache = new Map();
let fitHost = null;
/** 글꼴이 새로 들어왔을 때 부른다 — 잰 배율을 버리고 다시 잰다 */
export function resetFit() { fitCache.clear(); }

const bodyHeight = (sl) => (sl.layout === 'title' || sl.layout === 'thanks' ? 712 : 668);   // .sl-body 의 inset 과 맞춘다
function applyScale(el, sl, k) {
  const body = el.querySelector(':scope > .sl-body');
  body.style.cssText = '';
  if (k >= 0.999) return;
  Object.assign(body.style, {
    right: 'auto', bottom: 'auto', width: `${1280 / k}px`, height: `${bodyHeight(sl) / k}px`,
    transform: `scale(${k})`, transformOrigin: '0 0',
  });
}

/**
 * 장 안의 글자가 제 상자를 벗어나는가 — 글자 조각(텍스트 노드)마다 화면 자리를 재어
 *  ① 본문 영역(.sl-body) 밖 ② 감싼 상자(블록 요소) 밖  으로 나가면 넘친 것이다.
 *  절대 위치 요소(장식·꼬리표)는 제 상자까지만 본다. 줄 높이보다 큰 글꼴 높이는 글자 크기의 35% 까지 봐준다.
 */
export function overflowing(slide) {
  const body = slide.querySelector(':scope > .sl-body');
  const B = body.getBoundingClientRect();
  const k = B.width / body.offsetWidth || 1;   // 줄인 배율(화면 자리 ↔ CSS 크기)
  const bad = [];
  const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    if (!t.nodeValue.trim()) continue;
    const parent = t.parentElement;
    if (parent.closest('.title-arc, .thanks-arc, .zoom, .replay, [hidden]')) continue;
    const fs = parseFloat(getComputedStyle(parent).fontSize) * k;
    const tolY = fs * 0.35 + 1, tolX = 1.5;
    range.selectNodeContents(t);
    for (const r of range.getClientRects()) {
      if (r.width < 1) continue;
      const out = (box, tx = tolX, ty = tolY) => r.left < box.left - tx || r.right > box.right + tx || r.top < box.top - ty || r.bottom > box.bottom + ty;
      if (out(B)) { bad.push(parent); break; }
      let a = parent;
      let hit = false;
      while (a && a !== body) {
        const st = getComputedStyle(a);
        if (st.display !== 'inline' && st.display !== 'contents' && !a.classList.contains('tri') && !a.matches('.t-ko, .t-sub, .t-sub > span')) {
          if (out(a.getBoundingClientRect())) { hit = true; break; }
        }
        if (st.position === 'absolute' || st.position === 'fixed') break;
        a = a.parentElement;
      }
      if (hit) { bad.push(parent); break; }
    }
  }
  return bad;
}

/** 한·中·日 모드에서 이 장을 얼마나 줄여야 하는가 */
function fitScale(sl, ctx) {
  if (typeof document === 'undefined') return 1;
  const key = ctx.index;
  if (fitCache.has(key)) return fitCache.get(key);
  if (!fitHost) {
    fitHost = h('div', { class: 'fit-host', 'aria-hidden': 'true' });
    document.body.append(fitHost);
  }
  // 누르기 단추·안내가 있는 「움직이는 화면」으로 재되, 움직임(anim)은 꺼서 제자리에서 잰다
  const el = rawSlide(sl, { ...ctx, still: false, go: null });
  el.classList.remove('anim');
  fitHost.replaceChildren(el);
  // 뒤집는 카드(23장 맞히기)는 앞면 · 뒷면을 다 재어 본다
  const cards = [...el.querySelectorAll('.qcard')];
  const over = () => {
    if (overflowing(el).length) return true;
    if (!cards.length) return false;
    cards.forEach((c) => c.classList.add('open'));
    const bad = overflowing(el).length;
    cards.forEach((c) => c.classList.remove('open'));
    return bad > 0;
  };
  let k = 1;
  for (;;) {
    applyScale(el, sl, k);
    if (!over()) break;
    if (k - FIT_STEP < FIT_MIN - 1e-9) { console.warn(`[한·中·日] ${ctx.index + 1}장이 ${FIT_MIN} 배로 줄여도 넘칩니다`); break; }
    k = Math.round((k - FIT_STEP) * 1000) / 1000;
  }
  fitHost.replaceChildren();
  // 글꼴이 아직 들어오는 중이면 기억하지 않는다(다 들어온 뒤 다시 잰다)
  if (!document.fonts || document.fonts.status === 'loaded') fitCache.set(key, k);
  return k;
}

function rawSlide(sl, ctx) {
  const make = LAYOUTS[sl.layout];
  if (!make) throw new Error(`없는 장 모양: ${sl.layout}`);
  return h('section', {
    class: `slide l-${sl.layout}${sl.color ? ' has-color' : ''}${ctx.still ? ' still' : ' anim'}${isCjk(ctx) ? ' cjk' : ''}`,
    'data-color': sl.color || null,
    'data-id': sl.id || null,
    lang: baseLang(ctx),
  },
  h('div', { class: 'top-stripe' }, COLORS.map((c) => h('i', { class: `sw-${c.key}` }))),
  h('div', { class: 'sl-body' }, make(sl, ctx)),
  sl.layout === 'title' || sl.layout === 'thanks' ? null : foot(sl, ctx));
}

/** 장 하나를 만든다 */
export function buildSlide(sl, ctx) {
  const el = rawSlide(sl, ctx);
  if (isCjk(ctx)) {
    const k = fitScale(sl, ctx);
    applyScale(el, sl, k);
    el.dataset.fit = String(k);
  }
  return el;
}

export { rainbowArc };

/*! 일곱 빛깔 무지개 학급 — 대본 → 발표자 노트 (rainbow-class) · © 2026 티쳐무 · 모든 권리 보유
 *
 *  발표 대본(마크다운)의 장마다 글을 떼어 src/slides.js 의 발표자 노트로 넣는다.
 *    node tools/notes_from_script.mjs ko 대본/발표대본_천천히.md   ← 한국어 노트(notes.ko)
 *    node tools/notes_from_script.mjs en 대본/Enmoo-Lee_Rainbow-Class_Script_EN.md   ← 영어 노트(notes.en)
 *  장 제목은 「## N장 · …」(한국어) 또는 「## Slide N · …」(영어). 대본의 문단 하나가 노트의 한 줄이 된다.
 *  ⏱ 줄과 맨 끝 「---」 뒤(부록)는 넣지 않는다. 대본 폴더는 깃에 올리지 않으므로, 대본을 고치면 이 도구로 노트를 다시 맞춘다.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [lang, file] = process.argv.slice(2);
if (!['ko', 'en'].includes(lang) || !file) {
  console.error('쓰는 법: node tools/notes_from_script.mjs ko|en <대본.md>');
  process.exit(1);
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const md = fs.readFileSync(path.resolve(file), 'utf8').replace(/\r\n/g, '\n');
const srcPath = path.join(root, 'src/slides.js');
let src = fs.readFileSync(srcPath, 'utf8');
const { SLIDES } = await import(pathToFileURL(srcPath).href + '?t=' + Date.now());

// 「## N장 · 제목」 · 「## Slide N · 제목」 으로 나누고, 마지막 장은 「---」 앞까지만
const parts = md.split(/^## (?:(\d+)장|Slide (\d+)) · .*$/m);
const notes = {};
for (let i = 1; i < parts.length; i += 3) {
  const n = Number(parts[i] ?? parts[i + 1]);
  const body = parts[i + 2].split(/\n---\n/)[0];
  notes[n] = body.split(/\n\s*\n/).map((p) => p.trim())
    .filter((p) => p && !p.startsWith('⏱') && !p.startsWith('#'))
    .join('\n');
}
const count = Object.keys(notes).length;
if (count !== SLIDES.length) throw new Error(`장 수가 다릅니다: 대본 ${count} · 슬라이드 ${SLIDES.length}`);

// slides.js 안의 작은따옴표 글자열을 그대로 찾아 바꾼다
const lit = (s) => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
let changed = 0;
SLIDES.forEach((sl, i) => {
  const old = lit(sl.notes[lang]);
  const cnt = src.split(old).length - 1;
  if (cnt !== 1) throw new Error(`${i + 1}장 ${lang} 노트를 소스에서 ${cnt}번 찾았습니다`);
  const next = lit(notes[i + 1]);
  if (next !== old) changed++;
  src = src.replace(old, () => next);
});
fs.writeFileSync(srcPath, src);
console.log(`${lang} 노트 ${SLIDES.length}장 가운데 ${changed}장을 바꿨습니다`);

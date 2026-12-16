'use strict';

// The same 4,000 marks have two layouts. The ink reading stays local to the artwork.
function mountPortrait(rows) {
  const figure = document.querySelector('.portrait');
  const canvas = figure.querySelector('canvas');
  const switcher = figure.querySelector('.dot-switch');
  const note = figure.querySelector('.dot-note');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const cell = 1000 / rows[0].length;
  const points = [];
  rows.forEach((line, row) => {
    for (let column = 0; column < line.length; column += 1) {
      if (line[column] === '.') continue;
      const shade = parseInt(line[column], 36) / 35;
      const index = points.length;
      const group = Math.floor(index / 100);
      const x = (column + 0.5) * cell;
      const y = (row + 0.5) * 1250 / rows.length;
      points.push({
        x, y, r: (0.04 + 0.52 * Math.pow(shade, 0.78)) * cell,
        toX: 28 + (group % 5) * 195 + (index % 10) * 18.2,
        toY: 130 + Math.floor(group / 5) * 119 + (Math.floor(index / 10) % 10) * 10.4,
        lag: 0.18 * y / 1250 + 0.12 * x / 1000
      });
    }
  });
  if (points.length !== 4000) return;

  const blue = getComputedStyle(figure).getPropertyValue('--ink-blue').trim();
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let expanded = false;
  let progress = 0;
  let frame = 0;
  const clamp = n => Math.max(0, Math.min(n, 1));

  function draw(value) {
    ctx.setTransform(canvas.width / 1000, 0, 0, canvas.height / 1250, 0, 0);
    ctx.clearRect(0, 0, 1000, 1250);
    ctx.fillStyle = blue;
    ctx.beginPath();
    for (const dot of points) {
      const u = clamp((value - dot.lag) / 0.7);
      const t = u * u * (3 - 2 * u);
      const x = dot.x + (dot.toX - dot.x) * t;
      const y = dot.y + (dot.toY - dot.y) * t;
      const r = dot.r + (4.2 - dot.r) * t;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  function show(next, instant = false) {
    cancelAnimationFrame(frame);
    expanded = next;
    switcher.querySelector('span').textContent = next ? '초상으로 돌아가기' : '점 4,000개 펼치기';
    note.hidden = !next;
    canvas.setAttribute('aria-label', next
      ? '한 묶음이 100명인 AI 페르소나 40묶음'
      : '파란 점 4,000개로 그린 양준석의 초상');
    const target = Number(next);
    if (instant || still.matches) {
      progress = target;
      draw(progress);
      return;
    }
    const from = progress;
    const start = performance.now();
    const duration = Math.max(160, Math.abs(from - target) * 880);
    const update = now => {
      const time = clamp((now - start) / duration);
      progress = from + (target - from) * time;
      draw(progress);
      if (time < 1) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
  }

  draw(0);
  figure.querySelector('.fallback').hidden = true;
  canvas.hidden = switcher.hidden = false;
  switcher.addEventListener('click', () => show(!expanded));
  canvas.addEventListener('click', () => switcher.click());
  still.addEventListener('change', () => show(expanded, true));
  return { isExpanded: () => expanded, show };
}

const portrait = typeof portraitInk !== 'undefined' && mountPortrait(portraitInk);
const cases = Array.from(document.querySelectorAll('details.case'));
const hint = document.querySelector('.hint');
const recovery = document.querySelector('.recovery');
const retry = recovery.querySelector('button');
const printButton = document.querySelector('[data-action="print"]');
const initialMessage = recovery.querySelector('output').textContent;
hint.open = false;
retry.hidden = printButton.hidden = false;
retry.addEventListener('click', () => {
  const done = recovery.classList.toggle('done');
  recovery.querySelector('output').textContent = done
    ? '남은 작업을 마쳐 모든 응답을 저장했습니다.'
    : initialMessage;
  retry.textContent = done ? '중단 시점으로 돌아가기' : '남은 작업 재개';
});

// Native summaries retain their keyboard behavior. Deep links open the requested case.
function revealTarget() {
  const id = location.hash.slice(1);
  const target = cases.find(item => item.id === id);
  if (target && !target.open) {
    target.open = true;
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
}
window.addEventListener('hashchange', revealTarget);
revealTarget();

// Browsers can emit beforeprint more than once per dialog. Preserve the original state.
const exhibits = [...document.querySelectorAll('.news a[href^="assets/"]')];
const liveSite = 'https://nocha12.github.io/fullstack-ai-portfolio/';
let screenState;
window.addEventListener('beforeprint', () => {
  if (screenState) return;
  screenState = {
    opened: [...cases, hint].filter(item => item.open),
    expanded: portrait && portrait.isExpanded(),
    done: recovery.classList.contains('done'),
    localPaths: exhibits.map(link => link.getAttribute('href'))
  };
  for (const item of [...cases, hint]) item.open = true;
  exhibits.forEach((link, index) => {
    link.href = new URL(screenState.localPaths[index], liveSite).href;
  });
  if (portrait) portrait.show(false, true);
  if (screenState.done) retry.click();
});
window.addEventListener('afterprint', () => {
  if (!screenState) return;
  for (const item of [...cases, hint]) item.open = screenState.opened.includes(item);
  if (portrait) portrait.show(screenState.expanded, true);
  if (screenState.done) retry.click();
  exhibits.forEach((link, index) => link.setAttribute('href', screenState.localPaths[index]));
  screenState = undefined;
});
printButton.addEventListener('click', () => window.print());

// Rows drift on their own, rush when the page is scrolled, and stop under the pointer.
const show = document.querySelector<HTMLElement>('.show')!;
const pause = show.querySelector<HTMLButtonElement>('.pause')!;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const rows = [...show.querySelectorAll<HTMLElement>('.row')].map((el) => {
  const row = { drift: el.querySelector('ul')!.getAnimations()[0] as Animation | undefined, rate: 1, held: false };
  el.addEventListener('pointerenter', (e) => { row.held = e.pointerType === 'mouse'; run(); });
  el.addEventListener('pointerleave', () => { row.held = false; run(); });
  el.addEventListener('focusin', (e) => { row.held = (e.target as Element).matches(':focus-visible'); run(); });
  el.addEventListener('focusout', () => { row.held = false; run(); });
  return row;
});

let last = scrollY;
let rush = 0;
let running = false;
function step() {
  rush = Math.min(9, rush * 0.93 + Math.abs(scrollY - last) * 0.035);
  last = scrollY;
  let settled = rush < 0.02;
  const paused = pause.getAttribute('aria-pressed') === 'true';
  for (const row of rows) {
    const goal = paused || row.held ? 0 : 1 + rush;
    row.rate += (goal - row.rate) * 0.14;
    if (Math.abs(goal - row.rate) < 0.01) row.rate = goal;
    else settled = false;
    if (row.drift) row.drift.playbackRate = row.rate;
  }
  if (settled) running = false;
  else requestAnimationFrame(step);
}
function run() {
  if (running || calm.matches) return;
  running = true;
  requestAnimationFrame(step);
}
addEventListener('scroll', run, { passive: true });

pause.hidden = calm.matches;
pause.addEventListener('click', () => {
  const on = pause.getAttribute('aria-pressed') !== 'true';
  pause.setAttribute('aria-pressed', String(on));
  run();
});

// Flood the block with the colour of the thumbnail under the pointer or the keyboard focus.
function flood(target: EventTarget | null) {
  const shot = (target as Element | null)?.closest?.<HTMLElement>('.rows [data-tint]');
  show.style.cssText = shot ? `--ground:${shot.dataset.tint};--ink:${shot.dataset.ink};--soft:${shot.dataset.ink}` : '';
}
show.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') flood(e.target); });
show.addEventListener('pointerleave', () => flood(null));
show.addEventListener('focusin', (e) => flood(e.target));
show.addEventListener('focusout', () => flood(null));

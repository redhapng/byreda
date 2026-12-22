// The thumbnail starts inside the headline at 168px, YouTube's sidebar size, and scrolling grows it to fill the screen.
const hero = document.querySelector<HTMLElement>('.hero')!;
const stick = hero.querySelector<HTMLElement>('.stick')!;
const slot = hero.querySelector<HTMLElement>('.slot')!;
const grow = hero.querySelector<HTMLElement>('.grow')!;
const say = hero.querySelector<HTMLElement>('.say')!;
// Keep in step with the matching query in global.css: phones held sideways are too short for the effect.
const calm = matchMedia('(prefers-reduced-motion: reduce), (max-height: 520px)');

let from = { x: 0, y: 0, scale: 1 };
let queued = false;

function measure() {
  const box = stick.getBoundingClientRect();
  const s = slot.getBoundingClientRect();
  from = { x: s.left - box.left - grow.offsetLeft, y: s.top - box.top - grow.offsetTop, scale: s.width / grow.offsetWidth };
  draw();
}
function draw() {
  queued = false;
  if (calm.matches) return;
  const p = Math.min(1, Math.max(0, scrollY / (hero.offsetHeight - stick.offsetHeight)));
  const t = p * p * (3 - 2 * p);
  grow.style.transform = `translate(${from.x * (1 - t)}px, ${from.y * (1 - t)}px) scale(${from.scale + (1 - from.scale) * t})`;
  say.style.opacity = String(Math.max(0, 1 - p * 1.6));
  say.inert = p > 0.6;
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(draw); } }, { passive: true });
new ResizeObserver(measure).observe(stick);
calm.addEventListener('change', () => location.reload());
document.fonts.ready.then(() => { measure(); hero.classList.add('ready'); });

// Clicking a thumbnail hands that exact image to the next page, which grows it into place.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('click', (e) => {
  const shot = (e.target as Element).closest<HTMLAnchorElement>('a[data-shot]');
  if (!shot) return;
  document.querySelectorAll<HTMLElement>('[data-hero-shot], [data-shot] .frame').forEach((el) => (el.style.viewTransitionName = 'none'));
  shot.querySelector<HTMLElement>('.frame')!.style.viewTransitionName = 'shot';
});

// Moving across a project that has versions flips through them, left to right.
document.querySelectorAll<HTMLAnchorElement>('a[data-versions]').forEach((shot) => {
  const frame = shot.querySelector<HTMLElement>('.frame')!;
  let layers: HTMLImageElement[] = [];
  shot.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || calm.matches || layers.length) return;
    layers = (JSON.parse(shot.dataset.versions!) as string[]).map((src) => {
      const img = Object.assign(new Image(), { src, alt: '', className: 'version' });
      frame.append(img);
      return img;
    });
  });
  const show = (index: number) => layers.forEach((l, i) => l.classList.toggle('on', i === index - 1 && l.complete));
  shot.addEventListener('pointermove', (e) => {
    if (!layers.length) return;
    const box = frame.getBoundingClientRect();
    show(Math.min(layers.length, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * (layers.length + 1)))));
  });
  shot.addEventListener('pointerleave', () => show(0));
});

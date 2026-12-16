/* Plays the module illustrations: swaps each <img> for the same drawing inline
   so styles/module-motion.css can move its parts. If loading fails the still
   image stays; with reduced motion the drawing is shown still. */
(function (global) {
  'use strict';
  const canMove = Boolean(global.IntersectionObserver) && !global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let count = 0;

  async function inline(img) {
    const response = await fetch(img.getAttribute('src'));
    if (!response.ok) throw new Error('load');
    // Ids must be unique once several drawings share one page.
    const n = ++count;
    const text = (await response.text()).replace(/id="(\w+)"/g, `id="$1-m${n}"`).replace(/url\(#(\w+)\)/g, `url(#$1-m${n})`);
    const svg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
    if (svg.nodeName !== 'svg') throw new Error('parse');
    svg.setAttribute('class', 'module-art is-offscreen');
    svg.setAttribute('aria-hidden', 'true');
    img.replaceWith(svg);
    return svg;
  }

  async function start(images) {
    const art = (await Promise.all([...images].map(img => inline(img).catch(() => null)))).filter(Boolean);
    if (!canMove) return;
    // Drawings rest while they are scrolled out of view.
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('is-offscreen', !e.isIntersecting)), { threshold: .25 });
    art.forEach(svg => { svg.classList.add('is-playing'); observer.observe(svg); });
  }

  global.EuaModuleMotion = { start };
}(window));

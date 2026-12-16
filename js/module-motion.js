/* Plays the module illustrations: swaps each <img> for the same drawing inline
   so styles/module-motion.css can move its parts. If loading fails the still
   image stays; with reduced motion the drawing is shown still, with no button. */
(function (global) {
  'use strict';
  const KEY = 'eua-module-motion';
  const LABELS = {
    en: { pause: 'Pause animations', play: 'Play animations' },
    hy: { pause: 'Դադարեցնել շարժումը', play: 'Միացնել շարժումը' }
  };
  const canMove = Boolean(global.IntersectionObserver) && !global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let playing = true;
  let count = 0;
  try { playing = localStorage.getItem(KEY) !== 'off'; } catch (_) { /* optional */ }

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

  function refresh() {
    document.querySelectorAll('.module-art').forEach(svg => svg.classList.toggle('is-playing', playing));
    document.querySelectorAll('[data-motion-toggle]').forEach(button => {
      const label = LABELS[button.dataset.motionToggle][playing ? 'pause' : 'play'];
      button.classList.toggle('is-paused', !playing);
      if (button.classList.contains('motion-mini')) { button.setAttribute('aria-label', label); button.title = label; }
      else button.textContent = label;
    });
  }

  function wire(button, language) {
    button.dataset.motionToggle = language === 'en' ? 'en' : 'hy';
    button.addEventListener('click', () => {
      playing = !playing;
      try { localStorage.setItem(KEY, playing ? 'on' : 'off'); } catch (_) { /* optional */ }
      refresh();
    });
    button.hidden = false;
  }

  /* options.button: an existing button that controls all the images.
     options.host: selector of the box around one image that gets its own small button. */
  async function start(images, options) {
    const pairs = [...images].map(img => ({ img, host: options.host ? img.closest(options.host) : null }));
    const done = await Promise.all(pairs.map(async pair => {
      try { return { svg: await inline(pair.img), host: pair.host }; } catch (_) { return null; }
    }));
    const art = done.filter(Boolean);
    if (!art.length || !canMove) return;
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('is-offscreen', !e.isIntersecting)), { threshold: .25 });
    art.forEach(({ svg, host }) => {
      observer.observe(svg);
      if (!host) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'motion-mini';
      host.classList.add('motion-host');
      host.append(button);
      wire(button, options.language);
    });
    if (options.button) wire(options.button, options.language);
    refresh();
  }

  global.EuaModuleMotion = { start };
}(window));

/* AI4CoDev Team — Home page: a living framework diagram (original code; uses GSAP when present).
   The words DETERMINE / DESIGN / DEVELOP in the intro paragraph are linked to the corners of the
   triangle, and researchers / practitioners / learners to the circles. A gentle auto-cycle walks
   through the design-based research loop; corner hover takes over, while stakeholder hover is independent. */
(() => {
  'use strict';
  const art = document.querySelector('.stakeholder-art');
  const svg = art && art.querySelector('svg');
  const lead = document.querySelector('.hero-lead');
  if (!svg || !lead) return;
  const gsap = window.gsap;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const norm = s => String(s || '').replace(/\s+/g, ' ').trim().toUpperCase();

  /* ----- map text <-> shapes (read at runtime so Excel edits keep working) ----- */
  const groups = Array.from(svg.querySelectorAll(':scope > g'));
  const circles = Array.from(groups[0].querySelectorAll('circle'));            // researchers, practitioners, learners
  const triPath = svg.querySelector(':scope > path');
  const dots = Array.from(groups[1].querySelectorAll('circle'));               // top, left, right
  const q = k => svg.querySelector(`[data-key="${k}"]`);
  const corners = [
    { label: q('triangle_right'), dot: dots[2], x: 480, y: 381.41 },           // DETERMINE
    { label: q('triangle_left'),  dot: dots[1], x: 80,  y: 381.41 },           // DESIGN
    { label: q('triangle_top'),   dot: dots[0], x: 280, y: 35 }                // DEVELOP
  ].filter(c => c.label && c.dot).map(c => ({ ...c, name: norm(c.label.textContent), words: [] }));
  const stakes = [
    { label: q('triangle_researchers'),   circle: circles[0] },
    { label: q('triangle_practitioners'), circle: circles[1] },
    { label: q('triangle_learners'),      circle: circles[2] }
  ].filter(s => s.label && s.circle).map(s => ({ ...s, name: norm(s.label.textContent), words: [] }));

  const wire = () => {
    corners.forEach(c => { c.words = Array.from(lead.querySelectorAll('b, strong')).filter(w => norm(w.textContent) === c.name); });
    stakes.forEach(s => { s.words = Array.from(lead.querySelectorAll('stakeholder')).filter(w => norm(w.textContent) === s.name); });
  };
  wire();
  if (!corners.length) return;

  // Explicit research flow: DESIGN → DETERMINE → DESIGN → DEVELOP (both sides).
  const design = corners.find(c => c.name === 'DESIGN');
  const determine = corners.find(c => c.name === 'DETERMINE');
  const develop = corners.find(c => c.name === 'DEVELOP');
  const order = [determine, design, develop].filter(Boolean);

  /* ----- highlight helpers ----- */
  const edge = document.createElementNS(NS, 'path'); edge.setAttribute('class', 'edge-hot'); edge.style.opacity = 0;
  const edge2 = edge.cloneNode();
  triPath.after(edge, edge2);
  const ring = document.createElementNS(NS, 'circle'); ring.setAttribute('class', 'pulse-ring'); ring.setAttribute('r', 6); ring.style.opacity = 0;
  svg.append(ring);

  let current = null, previous = null;
  function setCorner(c, animate = true, sources = []) {
    if (gsap) { gsap.killTweensOf([edge, edge2]); gsap.set([edge, edge2], { opacity: 0 }); }
    corners.forEach(k => {
      const on = k === c;
      k.label.classList.toggle('is-hot-label', on);
      k.dot.classList.toggle('is-hot-dot', on);
      k.words.forEach(w => w.classList.toggle('is-hot', on));
      if (gsap) gsap.to(k.dot, { scale: on ? 2 : 1, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)', overwrite: 'auto' });
    });
    if (!c) { if (gsap) gsap.to([edge, ring], { opacity: 0, duration: 0.3 }); previous = current = null; return; }
    if (gsap && animate && !reduce) {
      ring.setAttribute('cx', c.x); ring.setAttribute('cy', c.y);
      gsap.fromTo(ring, { attr: { r: 6 }, opacity: 0.9 }, { attr: { r: 30 }, opacity: 0, duration: 1.1, ease: 'power2.out', overwrite: true });
      sources.forEach((from, i) => {
        const line = i === 0 ? edge : edge2;
        line.setAttribute('d', `M${from.x} ${from.y} L${c.x} ${c.y}`);
        const len = Math.hypot(c.x - from.x, c.y - from.y);
        gsap.fromTo(line, { strokeDasharray: len, strokeDashoffset: len, opacity: 0.95 },
          { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut', overwrite: true,
            onComplete: () => gsap.to(line, { opacity: 0, duration: 0.6 }) });
      });
    }
    previous = current; current = c;
  }
  function setStake(s) {
    stakes.forEach(k => {
      const on = k === s;
      k.circle.classList.toggle('is-hot-circle', on);
      k.label.classList.toggle('is-hot-stake', on);
      k.words.forEach(w => w.classList.toggle('is-hot', on));
    });
  }

  /* ----- auto cycle ----- */
  let timer = null, held = false, idx = -1;
  const step = () => {
    idx = (idx + 1) % order.length;
    const sources = idx === 0 ? [design] : idx === 1 ? [determine] : [determine, design];
    setCorner(order[idx], true, sources.filter(Boolean));
  };
  const start = () => { if (reduce || timer || held || document.hidden) return; step(); timer = setInterval(step, 2600); };
  const stop = () => { clearInterval(timer); timer = null; };
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  /* ----- hover / focus linking ----- */
  const hold = fn => () => { held = true; stop(); fn(); };
  const release = () => { held = false; idx = -1; setCorner(null); setStake(null); setTimeout(start, 900); };
  if (fine) {
    corners.forEach(c => {
      [c.label, c.dot, ...c.words].forEach(el => {
        el.addEventListener('pointerenter', hold(() => { previous = null; setStake(null); setCorner(c); }));
        el.addEventListener('pointerleave', release);
      });
    });
    stakes.forEach(s => {
      [s.label, s.circle, ...s.words].forEach(el => {
        el.addEventListener('pointerenter', () => setStake(s));
        el.addEventListener('pointerleave', () => setStake(null));
      });
    });
  }

  /* ----- tilt cards (home band) ----- */
  if (gsap && fine && !reduce) {
    document.querySelectorAll('.home-band .feature-card').forEach(card => {
      const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      gsap.set(card, { transformPerspective: 700 });
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 8);
        rx(((e.clientY - r.top) / r.height - 0.5) * -8);
      });
      card.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
  }

  /* ----- one-screen entrance for the lower band ----- */
  if (gsap && !reduce && matchMedia('(min-width: 1000px) and (min-height: 600px)').matches) {
    const t = gsap.timeline({ delay: 0.9, defaults: { ease: 'power3.out' } });
    t.from('.band-intro > *', { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.1, clearProps: 'opacity,visibility,transform' })
     .from('.band-areas-title', { y: 20, autoAlpha: 0, duration: 0.6, clearProps: 'opacity,visibility,transform' }, '<0.1')
     .from('.home-band .feature-card', { y: 34, autoAlpha: 0, duration: 0.7, stagger: 0.12, clearProps: 'opacity,visibility' }, '<0.1')
     .from('.band-cta', { y: 26, autoAlpha: 0, duration: 0.7, clearProps: 'opacity,visibility,transform' }, '-=0.3');
  }

  // Begin the walk-through once the diagram has finished drawing itself.
  setTimeout(start, 3400);
})();

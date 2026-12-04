/* AI4CoDev Team — motion layer (original code).
   Uses GSAP + ScrollTrigger + SplitText and Lenis from assets/vendor.
   Everything degrades gracefully: if a library fails to load, or the visitor prefers
   reduced motion, the site simply shows its normal static content. */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';
  const $ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // Pointer effects work without GSAP; they are purely CSS-variable driven.
  function spotlight(root = document) {
    if (!fine) return;
    $('.feature-card, .content-card, .director-profile, .researcher-card', root).forEach(card => {
      if (card.dataset.fxSpot) return;
      card.dataset.fxSpot = '1';
      card.classList.add('fx-spotlight');
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, { passive: true });
    });
  }
  spotlight();

  if (reduce || !hasGsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(window.SplitText);
  document.documentElement.classList.add('motion-on');

  /* ---------- Lenis smooth scroll, driven by the GSAP ticker ---------- */
  let lenis = null;
  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: { offset: -90 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    // Native <dialog>s scroll on their own and must not be hijacked.
    $('dialog').forEach(d => d.setAttribute('data-lenis-prevent', ''));
    $('dialog').forEach(d => {
      d.addEventListener('close', () => lenis.start());
      new MutationObserver(() => d.open ? lenis.stop() : lenis.start())
        .observe(d, { attributes: true, attributeFilter: ['open'] });
    });
  }

  /* ---------- Scroll progress bar ---------- */
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);
  gsap.to(bar, { scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.2 } });

  /* ---------- Header: shadow when scrolled, hides on scroll down ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: self => {
        const y = self.scroll();
        header.classList.toggle('is-scrolled', y > 8);
        const navOpen = document.querySelector('.primary-nav.is-open');
        const hide = self.direction === 1 && y > 220 && !navOpen;
        document.documentElement.style.setProperty('--hdr-offset', hide ? '0px' : '');
        gsap.to(header, { yPercent: hide ? -100 : 0, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
      }
    });
  }

  /* ---------- Hero ---------- */
  function splitReveal(el, opts = {}) {
    if (!el) return null;
    if (!window.SplitText) {
      return gsap.from(el, { y: 30, autoAlpha: 0, duration: 0.9, ease: 'power3.out', ...opts });
    }
    let tween;
    window.SplitText.create(el, {
      type: 'lines,words', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit: self => (tween = gsap.from(self.words, {
        yPercent: 110, duration: 0.9, stagger: 0.045, ease: 'power4.out', delay: opts.delay || 0
      }))
    });
    return tween;
  }

  const heroTitle = document.querySelector('.hero h1, .page-hero h1');
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  const init = () => {
    splitReveal(heroTitle);
    const lead = document.querySelector('.hero-lead, .page-lead');
    if (lead) tl.from(lead, { y: 24, autoAlpha: 0, duration: 0.9, clearProps: 'all' }, 0.35);
    const actions = $('.hero-actions > *');
    if (actions.length) tl.from(actions, { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.12, clearProps: 'all' }, 0.6);
    const bottom = $('.hero-bottom span');
    if (bottom.length) tl.from(bottom, { autoAlpha: 0, y: 10, duration: 0.7, stagger: 0.15, clearProps: 'all' }, 0.9);
    heroDiagram();
  };

  /* Framework diagram: draw the triangle, bloom the circles, then drift gently. */
  function heroDiagram() {
    const svg = document.querySelector('.stakeholder-art svg');
    if (!svg) return;
    const circles = $('circle', svg.querySelector('g'));
    const path = svg.querySelector('path');
    const dots = $('g:nth-of-type(2) circle', svg);
    const labels = $('text', svg);
    const len = path.getTotalLength();
    const d = gsap.timeline({ delay: 0.35, defaults: { ease: 'power3.out' } });
    d.from(circles, { scale: 0.5, autoAlpha: 0, transformOrigin: '50% 50%', duration: 1.2, stagger: 0.18 })
     .fromTo(path, { strokeDasharray: len, strokeDashoffset: len },
             { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset' }, 0.5)
     .from(dots, { scale: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.12, ease: 'back.out(3)' }, 1.4)
     .from(labels, { autoAlpha: 0, y: 8, duration: 0.7, stagger: 0.07 }, 1.2);
    // Slow, subtle breathing of the stakeholder circles (kept tiny so it never distracts).
    circles.forEach((c, i) => gsap.to(c, {
      x: (i - 1) * 6, y: i === 2 ? -6 : 6, duration: 5 + i, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2
    }));
    gsap.to('.stakeholder-art', {
      yPercent: -6, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
  }

  /* ---------- Scroll reveals ---------- */
  const SINGLE = '.section-heading, .section-intro .intro-grid > div, .split-callout > div, .team-heading-row, ' +
                 '.researcher-invitation, .director-area, .editor-note, .empty-news';
  const CARDS = '.feature-card, .content-card, .researcher-card';

  function reveal(root = document) {
    // Home page in one-screen mode: panels switch via tabs, so scroll reveals are not used.
    if (document.body.classList.contains('page-home') && matchMedia('(min-width: 1000px) and (min-height: 600px)').matches) { spotlight(root); magnetic(root); return; }
    $(SINGLE, root).forEach(el => {
      if (el.dataset.fxDone || el.closest('[hidden]')) return;
      el.dataset.fxDone = '1';
      gsap.from(el, {
        y: 36, autoAlpha: 0, duration: 0.9, ease: 'power3.out', clearProps: 'all',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });
    const fresh = $(CARDS, root).filter(el => !el.dataset.fxDone && !el.closest('[hidden]') && !el.closest('dialog'));
    fresh.forEach(el => { el.dataset.fxDone = '1'; });
    if (fresh.length) {
      gsap.set(fresh, { autoAlpha: 0, y: 44 });
      ScrollTrigger.batch(fresh, {
        start: 'top 90%', once: true,
        onEnter: batch => gsap.to(batch, {
          autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out', overwrite: true,
          clearProps: 'transform,opacity,visibility' // restores the CSS hover lift afterwards
        })
      });
    }
    spotlight(root);
    magnetic(root);
  }

  /* ---------- Magnetic buttons ---------- */
  function magnetic(root = document) {
    if (!fine) return;
    $('.button:not(.nav-contact), .project-open:not(.nav-contact)', root).forEach(btn => {
      if (btn.dataset.fxMag || btn.closest('.page-home .hero-actions, .page-home .band-cta')) return;
      btn.dataset.fxMag = '1';
      btn.classList.add('fx-magnetic');
      const x = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' });
      const y = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' });
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        x((e.clientX - (r.left + r.width / 2)) * 0.25);
        y((e.clientY - (r.top + r.height / 2)) * 0.35);
      });
      btn.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  }

  /* ---------- Boot ---------- */
  const boot = () => {
    init();
    reveal();
    // Excel-driven content (cards, project panels) can be (re)built after load.
    let t;
    new MutationObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => { reveal(); ScrollTrigger.refresh(); }, 80);
    }).observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
    window.addEventListener('load', () => ScrollTrigger.refresh());
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

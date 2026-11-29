import { gsap } from 'gsap';

/*
 * Animation primitives ported from the template's `components.js`.
 *
 * Durations, staggers and eases are the theme's original values. GSAP 2's
 * `TimelineMax.staggerTo(t, dur, vars, stagger)` maps to GSAP 3's
 * `tl.to(t, { duration, ...vars, stagger })`, and the theme's custom
 * `distribute({ amount, from })` is now built in as `stagger: { amount, from }`.
 */

export const EASE = {
  expoInOut: 'expo.inOut',
  power3Out: 'power3.out',
  power3InOut: 'power3.inOut',
  power4Out: 'power4.out',
};

/*
 * Targets may be a single element or a collection — the jQuery original called
 * `.find()` across a set (e.g. every top-level menu link at once).
 */
const list = (target) => {
  if (!target) return [];
  if (target instanceof Element) return [target];
  return [...target];
};

const collect = (target, sel) => list(target).flatMap((el) => [...el.querySelectorAll(sel)]);

const chars = (target) => collect(target, '.split-text__char');
const lines = (target) => collect(target, '.split-text__line');

/** The theme derives stagger origin and slide direction from `text-align`. */
const alignOf = (target) => {
  const el = list(target)[0];
  return el ? getComputedStyle(el).textAlign : 'left';
};

const staggerFrom = (el, override) => {
  if (override) return override;
  switch (alignOf(el)) {
    case 'center':
      return 'center';
    case 'right':
      return 'end';
    default:
      return 'start';
  }
};

const originOf = (el) => {
  switch (alignOf(el)) {
    case 'center':
      return 'center center';
    case 'right':
      return 'right center';
    default:
      return 'left center';
  }
};

/* ---------- initial states ---------- */

/**
 * Hides an element's chars offset by `x`. Left-aligned text slides in from the
 * right, right-aligned from the left, and centred text splits down the middle
 * so both halves converge — exactly as the original did.
 */
export function setCharsInitial(el, x = 50, y = 0) {
  const align = alignOf(el);

  if (align === 'left' || align === 'start') {
    gsap.set(chars(el), { x, y, autoAlpha: 0 });
    return;
  }
  if (align === 'right' || align === 'end') {
    gsap.set(chars(el), { x: -x, y: -y, autoAlpha: 0 });
    return;
  }

  lines(el).forEach((line) => {
    const words = [...line.querySelectorAll('.split-text__word')];
    // A single word splits at its middle character; multiple words split at the
    // middle word (the centre word itself is halved when the count is odd).
    const units = words.length === 1 ? [...chars(words[0])] : words;
    const mid = Math.ceil(units.length / 2);

    const expand = (group) =>
      group.flatMap((u) => (u.classList.contains('split-text__char') ? [u] : chars(u)));

    gsap.set(expand(units.slice(0, mid)), { x: -x, y: -y, autoAlpha: 0 });
    gsap.set(expand(units.slice(mid)), { x, y, autoAlpha: 0 });
  });
}

export function setLinesInitial(el, y = '100%') {
  gsap.set(lines(el), { y, autoAlpha: 0 });
}

/* ---------- reveals ---------- */

export function textIn(el, duration = 1.2, amount = 0.3, ease = EASE.power3InOut, from) {
  const tl = gsap.timeline();
  const targets = chars(el);
  if (!targets.length) return tl;

  return tl.to(targets, {
    duration,
    x: 0,
    y: 0,
    xPercent: 0,
    yPercent: 0,
    autoAlpha: 1,
    ease,
    stagger: { amount, from: staggerFrom(el, from) },
  });
}

export function textOut(
  el,
  duration = 1.2,
  amount = 0.3,
  ease = EASE.power3InOut,
  x = 0,
  y = 100,
  from,
) {
  const tl = gsap.timeline();
  if (!el) return tl;
  const targets = chars(el);
  if (!targets.length) return tl;

  return tl.to(targets, {
    duration,
    x,
    y,
    autoAlpha: 0,
    ease,
    stagger: { amount, from: staggerFrom(el, from) },
  });
}

export function linesIn(el, duration = 1.2, stagger = 0.02, ease = EASE.power3Out) {
  const tl = gsap.timeline();
  const targets = lines(el);
  if (!targets.length) return tl;

  return tl.to(targets, { duration, y: 0, yPercent: 0, autoAlpha: 1, ease, stagger });
}

export function linesOut(
  el,
  duration = 0.6,
  stagger = 0.02,
  y = '-100%',
  ease = EASE.power3InOut,
  reverse = false,
) {
  const tl = gsap.timeline();
  if (!el) return tl;
  let targets = [...lines(el)];
  if (reverse) targets = targets.reverse();
  if (!targets.length) return tl;

  return tl.to(targets, { duration, y, autoAlpha: 0, ease, stagger });
}

/** The thin accent rule under headings: scales out from its text-align edge. */
export function headlineIn(el, duration = 1.2, ease = EASE.power3InOut) {
  const tl = gsap.timeline();
  if (!el) return tl;
  return tl.to(el, { duration, scaleX: 1, scaleY: 1, transformOrigin: originOf(el), ease });
}

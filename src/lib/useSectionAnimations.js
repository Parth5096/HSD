import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitText } from './splitText';
import {
  EASE,
  headlineIn,
  linesIn,
  setCharsInitial,
  setLinesInitial,
  textIn,
  textOut,
} from './animations';

gsap.registerPlugin(ScrollTrigger);

const $ = (root, sel) => [...root.querySelectorAll(sel)];
const one = (root, sel) => root.querySelector(sel);

/*
 * Binds a timeline to a scroll position. The template used ScrollMagic with
 * `triggerHook: 0.85` and `reverse: false`, i.e. fire once when the trigger's
 * top reaches 85% down the viewport.
 */
function scene(section, timeline, trigger = section, autoReveal = true) {
  const delay = parseFloat(section.dataset.osAnimationDelay || 0) || 0;

  const master = gsap.timeline({
    delay,
    scrollTrigger: { trigger, start: 'top 85%', once: true },
  });

  if (autoReveal) master.set(section, { autoAlpha: 1 }, 0);
  master.add(timeline, 0);
  return master;
}

/* ---------- per-section timelines ---------- */

function mastheadAnimation(section) {
  const background = one(section, '.section-masthead__background');
  const curtain = one(section, '.section-masthead__curtain');
  const heading = one(section, '.section-masthead__heading');
  const subheading = one(section, '.section-masthead__subheading');
  const text = one(section, '.section-masthead__text');
  const headline = one(section, '.section__headline');
  const button = one(section, '.section-masthead__wrapper-button');

  if (headline) gsap.set(headline, { scaleX: 0, transformOrigin: 'left center' });
  if (curtain) gsap.set(curtain, { scaleY: 0, transformOrigin: 'bottom center' });
  if (background) gsap.set(background, { scale: 1.1 });
  if (button) gsap.set(button, { y: '100%', autoAlpha: 0 });

  const tl = gsap.timeline();
  if (subheading) tl.add(textIn(subheading, 1.2, 0.4, EASE.power3InOut));
  if (text) tl.add(linesIn(text, 1.2, 0.08, EASE.power3Out), '0.9');
  if (headline) tl.add(headlineIn(headline), '-=1.2');
  if (heading) tl.add(textIn(heading, 1.2, 0.4, EASE.power3InOut), '0');
  if (curtain) tl.to(curtain, { duration: 1.2, scaleY: 1, ease: EASE.expoInOut }, '0');
  if (background) tl.to(background, { duration: 2.4, scale: 1 }, '0');
  if (button) {
    tl.to(button, { duration: 1.2, y: '0%', autoAlpha: 1, ease: EASE.power3Out }, '0.9');
  }

  scene(section, tl);
}

function servicesAnimation(section) {
  const contents = $(section, '.section-services__content');
  const borderLines = $(section, '.section-services__border-line');
  const bg = $(section, '.section-services__bg');

  gsap.set(bg, { x: '-100%' });
  gsap.set(borderLines, { x: '-200%' });
  gsap.set(contents, { autoAlpha: 0, y: 40 });

  // A single staggered fade-up replaces the old per-character split reveal,
  // which was expensive to build (measuring every glyph) and janked on load.
  const tl = gsap.timeline();
  tl.to([...bg, ...borderLines], { duration: 1.2, x: '0%', ease: EASE.expoInOut });
  if (contents.length) {
    tl.to(
      contents,
      { duration: 0.9, autoAlpha: 1, y: 0, ease: EASE.power3Out, stagger: 0.12 },
      '-=0.7',
    );
  }

  scene(section, tl);
}

function contentAnimation(section) {
  const header = one(section, '.section-content__header');
  const headline = one(section, '.section__headline');
  const button = one(section, '.section-content__wrapper-button');

  if (headline) gsap.set(headline, { scaleX: 0, transformOrigin: 'left center' });
  if (button) gsap.set(button, { autoAlpha: 0, y: '50%' });

  const tl = gsap.timeline();
  tl.add(textIn(section, 1.2, 0.3, EASE.power3Out), '0')
    .add(linesIn(section, 1.2, 0.05), '0');
  if (headline) tl.add(headlineIn(headline), '0');
  if (button) tl.to(button, { duration: 1.2, autoAlpha: 1, y: '0%' }, '-=0.9');

  scene(section, tl, header || section);
}

function awardAnimation(figure) {
  const tl = gsap.timeline();
  tl.add(linesIn(figure, 1.2, 0.1), '0').add(textIn(figure, 1.2, 0.3, EASE.power3Out), '0');
  scene(figure, tl);
}

function counterAnimation(el) {
  const number = one(el, '.js-counter__number');
  if (!number) return;

  const start = parseFloat(el.dataset.counterStart) || 0;
  const target = parseFloat(el.dataset.counterTarget) || 100;
  const duration = parseFloat(el.dataset.counterDuration) || 4;
  const value = { val: start };

  number.textContent = start.toFixed(0);

  const tl = gsap.timeline();
  tl.to(value, {
    duration,
    val: target,
    ease: EASE.power4Out,
    onUpdate: () => {
      number.textContent = value.val.toFixed(0);
    },
  });

  scene(el, tl, el, false);
}

/* ---------- driver ---------- */

/**
 * Splits every `.split-text` in the page, applies the theme's initial hidden
 * states, then wires each known section to its scroll timeline. Mirrors the
 * module init that `components.js` ran on page load.
 */
export function useSectionAnimations(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const splits = [];
    const teardown = [];

    const ctx = gsap.context(() => {
      // 1. Split all text, and hide it according to `data-split-text-set`.
      $(root, '.split-text').forEach((el) => {
        splits.push(splitText(el, el.dataset.splitTextType || 'lines, words, chars'));
      });
      $(root, '[data-split-text-set="chars"]').forEach((el) => setCharsInitial(el, 50));
      $(root, '[data-split-text-set="lines"]').forEach((el) => setLinesInitial(el));

      // 2. Section timelines.
      $(root, '.section-masthead[data-os-animation]').forEach(mastheadAnimation);
      $(root, '.section-services[data-os-animation]').forEach(servicesAnimation);
      $(root, '.section-content[data-os-animation]').forEach(contentAnimation);
      $(root, '.figure-award[data-os-animation]').forEach(awardAnimation);
      $(root, '.js-counter').forEach(counterAnimation);

      // Card hover reveal is now pure CSS (see custom.css). It used to be wired
      // here with GSAP, but the slider/grid remount when live Sanity content
      // loads, and this hook only runs once — so the new cards never got wired.
      // CSS `:hover` has no such problem.
    }, root);

    ScrollTrigger.refresh();

    return () => {
      teardown.forEach((fn) => fn());
      ctx.revert();
      splits.forEach((split) => split.revert());
    };
  }, [ref]);
}

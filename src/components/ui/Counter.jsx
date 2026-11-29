/*
 * Markup only. `useSectionAnimations` finds `.js-counter`, reads these data
 * attributes and drives the count-up from a ScrollTrigger — matching the
 * template, which configured counters entirely through the DOM.
 */
const Counter = ({ start = 0, target, duration = 4, label }) => (
  <div
    className="counter js-counter"
    data-counter-start={start}
    data-counter-target={target}
    data-counter-duration={duration}
  >
    <div className="counter__number text-xl js-counter__number">{start}</div>
    <div className="counter__label">{label}</div>
  </div>
);

export default Counter;

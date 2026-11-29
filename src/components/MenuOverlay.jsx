import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { EASE, textIn, textOut } from '@/lib/animations';
import { MENU } from '@/data/menu';

const keyOf = (path) => path.join('-') || 'root';

/*
 * Recursive overlay menu.
 *
 * Every level is rendered up front; main.css positions each `.sub-menu`
 * absolutely over its parent with `opacity: 0`. Drilling down runs the
 * template's transition: the current level's characters fly out to the left
 * while the incoming level's fly in from the right.
 */
const MenuList = ({ items, path, registerList, onDrill, onHoverLetter, onNavigate }) => (
  <ul
    className={path.length ? 'sub-menu' : 'menu-overlay'}
    ref={(el) => registerList(keyOf(path), el)}
  >
    {items.map((item, i) => {
      const childPath = [...path, i];
      const hasChildren = Boolean(item.children?.length);
      const label = (
        <div
          className="menu-overlay__item-wrapper split-text"
          data-split-text-type="lines, words, chars"
        >
          {item.label}
        </div>
      );

      const shared = {
        'data-letter': item.letter,
        onMouseEnter: () => onHoverLetter(item.letter),
        onMouseLeave: () => onHoverLetter(null),
      };

      return (
        <li key={childPath.join('-')} className={hasChildren ? 'menu-item-has-children' : undefined}>
          {hasChildren ? (
            <a
              href="#"
              {...shared}
              onClick={(e) => {
                e.preventDefault();
                onDrill(childPath);
              }}
            >
              {label}
            </a>
          ) : item.to ? (
            <Link to={item.to} {...shared} onClick={onNavigate}>
              {label}
            </Link>
          ) : (
            // Pages from the original template that were not ported.
            <a href="#" {...shared} onClick={(e) => e.preventDefault()} aria-disabled="true">
              {label}
            </a>
          )}

          {hasChildren && (
            <MenuList
              items={item.children}
              path={childPath}
              registerList={registerList}
              onDrill={onDrill}
              onHoverLetter={onHoverLetter}
              onNavigate={onNavigate}
            />
          )}
        </li>
      );
    })}
  </ul>
);

/** Direct-child labels of a list — the only ones that animate at this level. */
const labelsOf = (el) => [...el.querySelectorAll(':scope > li > a > .menu-overlay__item-wrapper')];

const MenuOverlay = ({ stack, onDrill, onHoverLetter, onNavigate }) => {
  const lists = useRef(new Map());
  const prevKey = useRef('root');
  const prevDepth = useRef(0);
  const tl = useRef(null);

  const registerList = useMemo(
    () => (key, el) => {
      if (el) lists.current.set(key, el);
      else lists.current.delete(key);
    },
    [],
  );

  const activeKey = keyOf(stack);

  useEffect(() => {
    tl.current = gsap.timeline();
    return () => tl.current?.kill();
  }, []);

  useEffect(() => {
    const from = prevKey.current;
    if (from === activeKey) return;

    const drilling = stack.length > prevDepth.current;
    prevKey.current = activeKey;
    prevDepth.current = stack.length;

    const current = lists.current.get(from);
    const next = lists.current.get(activeKey);
    if (!current || !next) return;
    const timeline = tl.current;
    if (!timeline) return;

    // Only the labels move; hiding a parent <ul> would hide its sub-menus too,
    // since every level is a descendant of the root list.
    timeline
      .clear()
      .set(next, { autoAlpha: 1, zIndex: 100, pointerEvents: 'auto' }, '0')
      .set(current, { pointerEvents: 'none' }, '0')
      .add(
        textOut(labelsOf(current), 0.6, 0.4, EASE.power3Out, drilling ? -50 : 50, 0, 'start'),
      )
      .add(textIn(labelsOf(next), 0.6, 0.4, EASE.power3Out, 'start'), '-=0.6')
      .add(() => {
        if (from !== 'root') gsap.set(current, { autoAlpha: 0, zIndex: -1 });
      });
  }, [activeKey, stack.length]);

  return (
    <div className="header__wrapper-menu">
      <MenuList
        items={MENU}
        path={[]}
        registerList={registerList}
        onDrill={onDrill}
        onHoverLetter={onHoverLetter}
        onNavigate={onNavigate}
      />
    </div>
  );
};

export default MenuOverlay;
export { labelsOf, keyOf };

import { NavLink } from 'react-router-dom';
import { MENU } from '@/data/menu';

/*
 * Inline desktop navigation, matching `landing-page-2.html`.
 *
 * main.css gives `.menu > li:not(.menu-item-has-children) a` the accent
 * underline that sweeps in on hover — so every item gets it here, since this
 * menu has no dropdowns.
 */
const HeaderMenu = () => (
  <ul className="menu">
    {MENU.map(({ label, to }) => (
      <li key={label}>
        {to ? (
          <NavLink
            to={to}
            end={to === '/'}
            className={({ isActive }) => (isActive ? 'current-menu-item' : undefined)}
          >
            {label}
          </NavLink>
        ) : (
          // No page for this entry yet.
          <a href="#" onClick={(e) => e.preventDefault()}>
            {label}
          </a>
        )}
      </li>
    ))}
  </ul>
);

export default HeaderMenu;

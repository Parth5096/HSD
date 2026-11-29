import { NavLink } from 'react-router-dom';
import Logo from './ui/Logo';
import Social from './ui/Social';
import { FOOTER } from '@/data/site';
import { MENU } from '@/data/menu';

// Same entries as the header nav, minus Home (the logo already links there).
const FOOTER_LINKS = MENU.filter(({ to }) => to && to !== '/');

/*
 * Studio HSD footer — intentionally minimal (contact details live in the
 * contacts section). Dark to sit under the bg-dark-2 contacts section, with a
 * faint drifting dotted SVG and an animated accent line for quiet motion
 * (both disabled under prefers-reduced-motion — see custom.css).
 */
const Footer = () => (
  <footer className="footer footer-hsd bg-dark color-white">
    <svg className="footer-hsd__dots" aria-hidden="true" focusable="false">
      <defs>
        <pattern
          id="footer-hsd-dots"
          x="0"
          y="0"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.3" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#footer-hsd-dots)" />
    </svg>

    <div className="container footer-hsd__inner">
      <div className="footer-hsd__top">
        <div className="footer-hsd__brand">
          <Logo />
          <p className="footer-hsd__tagline">{FOOTER.tagline}</p>
        </div>
        <nav className="footer-hsd__nav" aria-label="Footer">
          <ul className="footer-hsd__menu">
            {FOOTER_LINKS.map(({ label, to }) => (
              <li key={label}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `footer-hsd__link${isActive ? ' footer-hsd__link_active' : ''}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-hsd__social">
          <Social />
        </div>
      </div>

      <div className="footer-hsd__bottom">
        <small className="footer-hsd__copyright">{FOOTER.copyright}</small>
        <a className="footer-hsd__totop" href="#top" aria-label="Back to top">
          <i className="material-icons">keyboard_arrow_up</i>
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;

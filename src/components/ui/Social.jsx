import { useSiteSettings } from '@/lib/useContent';

const Social = () => {
  const { social } = useSiteSettings();

  return (
    <ul className="social">
      {social.map(({ icon, label, href }) => (
        <li className="social__item" key={icon}>
          <a className={`fa ${icon}`} href={href} aria-label={label} />
        </li>
      ))}
    </ul>
  );
};

export default Social;

import { Link } from 'react-router-dom';

const Logo = ({ onClick }) => (
  <Link className="logo" to="/" onClick={onClick} aria-label="Cassio — home">
    <img className="logo__img" src="/assets/img/logo/logo.png" alt="Cassio" />
  </Link>
);

export default Logo;

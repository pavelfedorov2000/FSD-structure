import { Link } from 'react-router';

import { ROUTES } from '@shared/routes';

import './header.scss';

export const Header = () => (
  <header className="header">
    <Link className="header__logo" to={ROUTES.home}>
      FSD Structure
    </Link>
  </header>
);

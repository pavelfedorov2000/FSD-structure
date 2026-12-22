import { Link } from 'react-router';

import { ROUTES } from '@shared/routes';

import './not-found-page.scss';

export const NotFoundPage = () => (
  <div className="not-found-page">
    <h1 className="not-found-page__title">Страница не найдена</h1>
    <Link to={ROUTES.home}>На главную</Link>
  </div>
);

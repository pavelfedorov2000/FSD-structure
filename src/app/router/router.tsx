import { createBrowserRouter } from 'react-router';

import { HomePage } from '@pages/home';
import { NotFoundPage } from '@pages/not-found';
import { MainLayout } from '../layouts';

import { ROUTES } from '@shared/routes';

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: ROUTES.home, element: <HomePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

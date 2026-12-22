import { Outlet } from 'react-router';

import { Header } from '@widgets/header';

import './main-layout.scss';

export const MainLayout = () => (
  <>
    <Header />
    <main className="main-layout">
      <Outlet />
    </main>
  </>
);

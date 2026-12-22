import { PostList } from '@widgets/post-list';

import './home-page.scss';

export const HomePage = () => (
  <div className="home-page">
    <h1 className="home-page__title">Feature-Sliced Design</h1>
    <PostList />
  </div>
);

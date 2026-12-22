import { LikePostButton } from '@features/like-post';
import { PostCard, POSTS } from '@entities/post';

import './post-list.scss';

export const PostList = () => (
  <ul className="post-list">
    {POSTS.map((post) => (
      <li key={post.id} className="post-list__item">
        <PostCard className="post-list__card" post={post} action={<LikePostButton />} />
      </li>
    ))}
  </ul>
);

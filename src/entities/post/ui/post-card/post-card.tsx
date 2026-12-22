import type { TPostCardProps } from './post-card.props';

import { getClassName } from '@shared/lib';

import './post-card.scss';

export const PostCard = ({ post, action, className, ...props }: TPostCardProps) => (
  <article {...props} className={getClassName({ block: 'post-card', className })}>
    <h2 className="post-card__title">{post.title}</h2>
    <p className="post-card__text">{post.text}</p>
    {action}
  </article>
);

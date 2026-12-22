import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import type { TPost } from '../../model';

export type TPostCardProps = ComponentPropsWithoutRef<'article'> & {
  post: TPost;
  /** Слот для действия: сущность не знает о фичах, их передаёт вышестоящий слой */
  action?: ReactNode;
};

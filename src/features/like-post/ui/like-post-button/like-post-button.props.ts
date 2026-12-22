import type { ComponentPropsWithoutRef } from 'react';

export type TLikePostButtonProps = Omit<
  ComponentPropsWithoutRef<'button'>,
  'children' | 'onClick' | 'aria-pressed'
>;

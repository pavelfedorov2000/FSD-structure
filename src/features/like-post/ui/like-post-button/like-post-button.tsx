import { getLikeButtonText } from '../../lib';
import { useLikePost } from '../../model';
import type { TLikePostButtonProps } from './like-post-button.props';

import { Button, BUTTON_MODS } from '@shared/ui';
import { getClassName } from '@shared/lib';

import './like-post-button.scss';

export const LikePostButton = ({ className, ...props }: TLikePostButtonProps) => {
  const { isLiked, toggleLike } = useLikePost();

  return (
    <Button
      {...props}
      mods={[BUTTON_MODS.variant.outline, BUTTON_MODS.size.small]}
      className={getClassName({ block: 'like-post-button', className })}
      aria-pressed={isLiked}
      onClick={toggleLike}
    >
      {getLikeButtonText(isLiked)}
    </Button>
  );
};

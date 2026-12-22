import { useBooleanState } from '@shared/hooks';

export const useLikePost = () => {
  const { value: isLiked, toggle: toggleLike } = useBooleanState();

  return { isLiked, toggleLike };
};

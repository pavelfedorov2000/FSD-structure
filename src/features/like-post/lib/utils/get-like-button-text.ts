import { LIKE_BUTTON_TEXTS } from '../../model';

export const getLikeButtonText = (isLiked: boolean) =>
  isLiked ? LIKE_BUTTON_TEXTS.liked : LIKE_BUTTON_TEXTS.notLiked;

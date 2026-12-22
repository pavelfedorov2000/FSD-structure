type TClassNameParams = {
  block: string;
  mods?: readonly string[];
  className?: string;
};

/** getClassName({ block: 'button', mods: ['primary'], className: 'card__btn' }) → 'button button--primary card__btn' */
export const getClassName = ({ block, mods = [], className }: TClassNameParams) =>
  [block, ...mods.map((mod) => `${block}--${mod}`), className].filter(Boolean).join(' ');

import type { TButtonProps } from './button.props';

import { getClassName } from '@shared/lib';

import './button.scss';

export const Button = ({ mods, className, type = 'button', ...props }: TButtonProps) => (
  <button {...props} type={type} className={getClassName({ block: 'button', mods, className })} />
);

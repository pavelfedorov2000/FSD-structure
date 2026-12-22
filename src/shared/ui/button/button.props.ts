import type { ComponentPropsWithoutRef } from 'react';

import type { BUTTON_MODS } from './button.constants';

type TButtonModGroups = typeof BUTTON_MODS;

export type TButtonMod = {
  [Group in keyof TButtonModGroups]: TButtonModGroups[Group][keyof TButtonModGroups[Group]];
}[keyof TButtonModGroups];

export type TButtonProps = ComponentPropsWithoutRef<'button'> & {
  mods?: readonly TButtonMod[];
};

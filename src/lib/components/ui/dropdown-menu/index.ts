import './dropdown-menu.css';
import {
	MenuItem as UiMenuItem,
	MenuCheckboxItem as UiMenuCheckboxItem,
	MenuRadioItem as UiMenuRadioItem
} from '@ui-sdk/svelte/menu';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

export const MenuItem = UiMenuItem as Styled<
	typeof UiMenuItem,
	VariantOf<'menu-item'>,
	SizeOf<'menu-item'>
>;
export { MenuItem as Item };
export const MenuCheckboxItem = UiMenuCheckboxItem as Styled<
	typeof UiMenuCheckboxItem,
	VariantOf<'menu-checkbox-item'>,
	SizeOf<'menu-checkbox-item'>
>;
export { MenuCheckboxItem as CheckboxItem };
export const MenuRadioItem = UiMenuRadioItem as Styled<
	typeof UiMenuRadioItem,
	VariantOf<'menu-radio-item'>,
	SizeOf<'menu-radio-item'>
>;
export { MenuRadioItem as RadioItem };

export {
	Menu,
	Menu as Root,
	MenuTrigger,
	MenuTrigger as Trigger,
	MenuContextTrigger,
	MenuContextTrigger as ContextTrigger,
	MenuContent,
	MenuContent as Content,
	MenuItemIcon,
	MenuItemIcon as ItemIcon,
	MenuItemIndicator,
	MenuItemIndicator as ItemIndicator,
	MenuRadioGroup,
	MenuRadioGroup as RadioGroup,
	MenuGroup,
	MenuGroup as Group,
	MenuGroupLabel,
	MenuGroupLabel as GroupLabel,
	MenuSeparator,
	MenuSeparator as Separator,
	MenuShortcut,
	MenuShortcut as Shortcut,
	MenuSub,
	MenuSub as Sub,
	MenuSubTrigger,
	MenuSubTrigger as SubTrigger,
	MenuSubContent,
	MenuSubContent as SubContent,
	MenuItems,
	MenuItems as Items,
	createMenuController,
	createMenuController as createController
} from '@ui-sdk/svelte/menu';
export type {
	MenuActionDetails,
	MenuApi,
	MenuCheckboxItemProps,
	MenuCheckboxItemState,
	MenuCheckedChangeDetails,
	MenuCheckedChangeReason,
	MenuContentProps,
	MenuContentState,
	MenuContextTriggerProps,
	MenuContextTriggerState,
	MenuController,
	MenuData,
	MenuDataItem,
	MenuDismissReason,
	MenuFinalFocus,
	MenuItemIconProps,
	MenuItemIconState,
	MenuItemIndicatorProps,
	MenuItemIndicatorState,
	MenuItemProps,
	MenuItemState,
	MenuOpenChangeReason,
	MenuOpenOptions,
	MenuOptions,
	MenuPayloadChangeReason,
	MenuPrimitive,
	MenuRadioGroupProps,
	MenuRadioGroupState,
	MenuRadioItemProps,
	MenuRadioItemState,
	MenuSubTriggerProps,
	MenuTriggerProps,
	MenuTriggerState,
	MenuValueChangeDetails,
	MenuValueChangeReason
} from '@ui-sdk/svelte/menu';

import './dropdown-menu.css';
import {
	MenuItem as UiMenuItem,
	MenuCheckboxItem as UiMenuCheckboxItem,
	MenuRadioItem as UiMenuRadioItem
} from '@ui-sdk/svelte/menu';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

const MenuItem = UiMenuItem as Styled<
	typeof UiMenuItem,
	VariantOf<'menu-item'>,
	SizeOf<'menu-item'>
>;
export { MenuItem as Item };
const MenuCheckboxItem = UiMenuCheckboxItem as Styled<
	typeof UiMenuCheckboxItem,
	VariantOf<'menu-checkbox-item'>,
	SizeOf<'menu-checkbox-item'>
>;
export { MenuCheckboxItem as CheckboxItem };
const MenuRadioItem = UiMenuRadioItem as Styled<
	typeof UiMenuRadioItem,
	VariantOf<'menu-radio-item'>,
	SizeOf<'menu-radio-item'>
>;
export { MenuRadioItem as RadioItem };

export {
	Menu as Root,
	MenuTrigger as Trigger,
	MenuContextTrigger as ContextTrigger,
	MenuContent as Content,
	MenuItemIcon as ItemIcon,
	MenuItemIndicator as ItemIndicator,
	MenuRadioGroup as RadioGroup,
	MenuGroup as Group,
	MenuGroupLabel as GroupLabel,
	MenuSeparator as Separator,
	MenuShortcut as Shortcut,
	MenuSub as Sub,
	MenuSubTrigger as SubTrigger,
	MenuSubContent as SubContent,
	MenuItems as Items,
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

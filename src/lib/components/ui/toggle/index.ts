import './toggle.css';
import { Toggle as UiToggle } from '@ui-sdk/svelte/toggle';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

export const Toggle = UiToggle as Styled<typeof UiToggle, VariantOf<'toggle'>, SizeOf<'toggle'>>;
export { Toggle as Root };

export {
	ToggleGroup,
	ToggleGroup as Group,
	ToggleIcon,
	ToggleIcon as Icon,
	createToggleController,
	createToggleController as createController,
	createToggleGroupController
} from '@ui-sdk/svelte/toggle';
export type {
	ToggleApi,
	ToggleChangeOptions,
	ToggleController,
	ToggleGroupApi,
	ToggleGroupChangeOptions,
	ToggleGroupController,
	ToggleGroupOptions,
	ToggleGroupOrientation,
	ToggleGroupPrimitive,
	ToggleGroupState,
	ToggleGroupValueChangeReason,
	ToggleIconProps,
	ToggleIconState,
	ToggleOptions,
	TogglePressedChangeReason,
	TogglePrimitive,
	ToggleState
} from '@ui-sdk/svelte/toggle';

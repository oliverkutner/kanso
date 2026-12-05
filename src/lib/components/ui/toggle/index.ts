import './toggle.css';
import { Toggle as UiToggle } from '@ui-sdk/svelte/toggle';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

const Toggle = UiToggle as Styled<typeof UiToggle, VariantOf<'toggle'>, SizeOf<'toggle'>>;
export { Toggle as Root };

export {
	ToggleGroup as Group,
	ToggleIcon as Icon,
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

import './input.css';
import { Input as UiInput } from '@ui-sdk/svelte/input';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

export const Input = UiInput as Styled<typeof UiInput, VariantOf<'input'>, SizeOf<'input'>>;
export { Input as Root };

export {
	InputGroup,
	InputGroup as Group,
	InputClear,
	InputClear as Clear,
	createInputController,
	createInputController as createController
} from '@ui-sdk/svelte/input';
export type {
	InputController,
	InputGroupOptions,
	InputGroupPrimitive,
	InputGroupState,
	InputOptions,
	InputPrimitive,
	InputProps,
	InputState,
	InputValueChangeReason
} from '@ui-sdk/svelte/input';

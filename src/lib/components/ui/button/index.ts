import './button.css';
import { Button as UiButton } from '@ui-sdk/svelte/button';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

export const Button = UiButton as Styled<typeof UiButton, VariantOf<'button'>, SizeOf<'button'>>;
export { Button as Root };
export type {
	ButtonActionDetails,
	ButtonApi,
	ButtonOptions,
	ButtonPrimitive,
	ButtonState
} from '@ui-sdk/svelte/button';

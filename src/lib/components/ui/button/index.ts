import './button.css';
import type { Component } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { WithElementRef } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';
import RawButton from './button.svelte';

export type ButtonVariant = VariantOf<'button'>;
export type ButtonSize = SizeOf<'button'>;

export interface ButtonProps extends Omit<
	WithElementRef<HTMLButtonAttributes, HTMLButtonElement | HTMLAnchorElement>,
	'data-variant' | 'data-size'
> {
	'data-variant'?: ButtonVariant;
	'data-size'?: ButtonSize;
	pending?: boolean;
	href?: string;
	target?: HTMLAnchorAttributes['target'];
	rel?: HTMLAnchorAttributes['rel'];
	download?: HTMLAnchorAttributes['download'];
}

export const Button = RawButton as Component<ButtonProps>;
export { ActionButton } from './action-button.js';
export type {
	ButtonActionDetails,
	ButtonApi,
	ButtonOptions,
	ButtonPrimitive,
	ButtonState
} from '@ui-sdk/svelte/button';

import { Button as UiButton } from '@ui-sdk/svelte/button';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

export const ActionButton = UiButton as Styled<
	typeof UiButton,
	VariantOf<'button'>,
	SizeOf<'button'>
>;

import './avatar.css';
import { Avatar as UiAvatar } from '@ui-sdk/svelte/avatar';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

export const Avatar = UiAvatar as Styled<typeof UiAvatar, VariantOf<'avatar'>, SizeOf<'avatar'>>;
export { Avatar as Root };

export {
	AvatarFallback,
	AvatarFallback as Fallback,
	AvatarImage,
	AvatarImage as Image
} from '@ui-sdk/svelte/avatar';
export type {
	AvatarFallbackProps,
	AvatarLoadingStatus,
	AvatarLoadingStatusChangeReason,
	AvatarOptions,
	AvatarPrimitive,
	AvatarState
} from '@ui-sdk/svelte/avatar';

import './toast.css';
import { ToastAction as UiToastAction, ToastClose as UiToastClose } from '@ui-sdk/svelte/toast';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

export const ToastAction = UiToastAction as Styled<
	typeof UiToastAction,
	VariantOf<'toast-action'>,
	SizeOf<'toast-action'>
>;
export { ToastAction as Action };
export const ToastClose = UiToastClose as Styled<
	typeof UiToastClose,
	VariantOf<'toast-close'>,
	SizeOf<'toast-close'>
>;
export { ToastClose as Close };

export {
	Toast,
	Toast as Root,
	ToastRegion,
	ToastRegion as Region,
	ToastTitle,
	ToastTitle as Title,
	ToastDescription,
	ToastDescription as Description,
	toast,
	createToaster
} from '@ui-sdk/svelte/toast';
export type {
	ToastActionData,
	ToastActionDetails,
	ToastActionProps,
	ToastButtonState,
	ToastCancel,
	ToastCloseProps,
	ToastContent,
	ToastData,
	ToastDismissDetails,
	ToastDismissReason,
	Toaster,
	ToastItem,
	ToastOptions,
	ToastPauseReason,
	ToastRegionOptions,
	ToastRegionPrimitive,
	ToastRegionProps,
	ToastRegionState,
	ToastState,
	ToastType
} from '@ui-sdk/svelte/toast';

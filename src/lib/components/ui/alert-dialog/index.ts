import '../dialog/dialog.css';
import {
	AlertDialogTrigger as UiAlertDialogTrigger,
	AlertDialogClose as UiAlertDialogClose
} from '@ui-sdk/svelte/alert-dialog';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

const AlertDialogTrigger = UiAlertDialogTrigger as Styled<
	typeof UiAlertDialogTrigger,
	VariantOf<'alert-dialog-trigger'>,
	SizeOf<'alert-dialog-trigger'>
>;
export { AlertDialogTrigger as Trigger };
const AlertDialogClose = UiAlertDialogClose as Styled<
	typeof UiAlertDialogClose,
	VariantOf<'alert-dialog-close'>,
	SizeOf<'alert-dialog-close'>
>;
export { AlertDialogClose as Close };

/* Layout parts Kanso adds (plain <div>s), so shadcn-style markup works unchanged. */
export { default as Header } from './alert-dialog-header.svelte';
export { default as Footer } from './alert-dialog-footer.svelte';

export {
	AlertDialog as Root,
	AlertDialogBackdrop as Backdrop,
	AlertDialogContent as Content,
	AlertDialogTitle as Title,
	AlertDialogDescription as Description,
	AlertDialogShortcut as Shortcut,
	confirm,
	createAlertDialogController as createController,
	createConfirm
} from '@ui-sdk/svelte/alert-dialog';
export type {
	AlertDialogBackdropState,
	AlertDialogCloseActionDetails,
	AlertDialogCloseProps,
	AlertDialogCloseState,
	AlertDialogContentProps,
	AlertDialogContentState,
	AlertDialogController,
	AlertDialogOpenChangeReason,
	AlertDialogOptions,
	AlertDialogPayloadChangeReason,
	AlertDialogPrimitive,
	AlertDialogShortcutProps,
	AlertDialogShortcutState,
	AlertDialogTriggerProps,
	AlertDialogTriggerState,
	ConfirmEntry,
	ConfirmOptions
} from '@ui-sdk/svelte/alert-dialog';

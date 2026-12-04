import '../dialog/dialog.css';
import {
	AlertDialogTrigger as UiAlertDialogTrigger,
	AlertDialogClose as UiAlertDialogClose
} from '@ui-sdk/svelte/alert-dialog';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

export const AlertDialogTrigger = UiAlertDialogTrigger as Styled<
	typeof UiAlertDialogTrigger,
	VariantOf<'alert-dialog-trigger'>,
	SizeOf<'alert-dialog-trigger'>
>;
export { AlertDialogTrigger as Trigger };
export const AlertDialogClose = UiAlertDialogClose as Styled<
	typeof UiAlertDialogClose,
	VariantOf<'alert-dialog-close'>,
	SizeOf<'alert-dialog-close'>
>;
export { AlertDialogClose as Close };

export {
	AlertDialog,
	AlertDialog as Root,
	AlertDialogBackdrop,
	AlertDialogBackdrop as Backdrop,
	AlertDialogContent,
	AlertDialogContent as Content,
	AlertDialogTitle,
	AlertDialogTitle as Title,
	AlertDialogDescription,
	AlertDialogDescription as Description,
	AlertDialogShortcut,
	AlertDialogShortcut as Shortcut,
	confirm,
	createAlertDialogController,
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

import './dialog.css';
import {
	DialogTrigger as UiDialogTrigger,
	DialogClose as UiDialogClose
} from '@ui-sdk/svelte/dialog';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

export const DialogTrigger = UiDialogTrigger as Styled<
	typeof UiDialogTrigger,
	VariantOf<'dialog-trigger'>,
	SizeOf<'dialog-trigger'>
>;
export { DialogTrigger as Trigger };
export const DialogClose = UiDialogClose as Styled<
	typeof UiDialogClose,
	VariantOf<'dialog-close'>,
	SizeOf<'dialog-close'>
>;
export { DialogClose as Close };

export {
	Dialog,
	Dialog as Root,
	DialogBackdrop,
	DialogBackdrop as Backdrop,
	DialogContent,
	DialogContent as Content,
	DialogTitle,
	DialogTitle as Title,
	DialogDescription,
	DialogDescription as Description,
	DialogShortcut,
	DialogShortcut as Shortcut,
	createDialogController,
	createDialogController as createController
} from '@ui-sdk/svelte/dialog';
export type {
	DialogApi,
	DialogBackdropState,
	DialogCloseActionDetails,
	DialogCloseProps,
	DialogCloseState,
	DialogContentProps,
	DialogContentState,
	DialogController,
	DialogDismissAttemptDetails,
	DialogDismissReason,
	DialogFinalFocus,
	DialogInitialFocus,
	DialogOpenChangeDetails,
	DialogOpenChangeReason,
	DialogOptions,
	DialogPayloadChangeReason,
	DialogPrimitive,
	DialogSharedOptions,
	DialogShortcutProps,
	DialogShortcutState,
	DialogTriggerProps,
	DialogTriggerState
} from '@ui-sdk/svelte/dialog';

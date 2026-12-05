import './dialog.css';
import {
	DialogTrigger as UiDialogTrigger,
	DialogClose as UiDialogClose
} from '@ui-sdk/svelte/dialog';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

const DialogTrigger = UiDialogTrigger as Styled<
	typeof UiDialogTrigger,
	VariantOf<'dialog-trigger'>,
	SizeOf<'dialog-trigger'>
>;
export { DialogTrigger as Trigger };
const DialogClose = UiDialogClose as Styled<
	typeof UiDialogClose,
	VariantOf<'dialog-close'>,
	SizeOf<'dialog-close'>
>;
export { DialogClose as Close };

/* Layout parts Kanso adds (plain <div>s), so shadcn-style markup works unchanged. */
export { default as Header } from './dialog-header.svelte';
export { default as Footer } from './dialog-footer.svelte';

export {
	Dialog as Root,
	DialogBackdrop as Backdrop,
	DialogContent as Content,
	DialogTitle as Title,
	DialogDescription as Description,
	DialogShortcut as Shortcut,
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

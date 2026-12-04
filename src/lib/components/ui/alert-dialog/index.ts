import '../dialog/dialog.css';

export {
	AlertDialog,
	AlertDialog as Root,
	AlertDialogTrigger,
	AlertDialogTrigger as Trigger,
	AlertDialogBackdrop,
	AlertDialogBackdrop as Backdrop,
	AlertDialogContent,
	AlertDialogContent as Content,
	AlertDialogTitle,
	AlertDialogTitle as Title,
	AlertDialogDescription,
	AlertDialogDescription as Description,
	AlertDialogClose,
	AlertDialogClose as Close,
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

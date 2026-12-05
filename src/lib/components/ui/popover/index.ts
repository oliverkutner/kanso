import './popover.css';
import {
	PopoverTrigger as UiPopoverTrigger,
	PopoverClose as UiPopoverClose
} from '@ui-sdk/svelte/popover';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

const PopoverTrigger = UiPopoverTrigger as Styled<
	typeof UiPopoverTrigger,
	VariantOf<'popover-trigger'>,
	SizeOf<'popover-trigger'>
>;
export { PopoverTrigger as Trigger };
const PopoverClose = UiPopoverClose as Styled<
	typeof UiPopoverClose,
	VariantOf<'popover-close'>,
	SizeOf<'popover-close'>
>;
export { PopoverClose as Close };

export {
	Popover as Root,
	PopoverArrow as Arrow,
	PopoverContent as Content,
	PopoverDescription as Description,
	PopoverShortcut as Shortcut,
	PopoverTitle as Title,
	createPopoverController as createController
} from '@ui-sdk/svelte/popover';
export type {
	PopoverApi,
	PopoverArrowState,
	PopoverContentProps,
	PopoverContentState,
	PopoverController,
	PopoverDismissReason,
	PopoverFinalFocus,
	PopoverInitialFocus,
	PopoverOpenChangeReason,
	PopoverOptions,
	PopoverPayloadChangeReason,
	PopoverPrimitive,
	PopoverShortcutProps,
	PopoverShortcutState,
	PopoverTriggerProps,
	PopoverTriggerState
} from '@ui-sdk/svelte/popover';

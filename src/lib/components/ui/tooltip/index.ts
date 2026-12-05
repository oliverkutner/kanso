import '../button/button.css';
import './tooltip.css';
import { TooltipTrigger as UiTooltipTrigger } from '@ui-sdk/svelte/tooltip';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

const TooltipTrigger = UiTooltipTrigger as Styled<
	typeof UiTooltipTrigger,
	VariantOf<'tooltip-trigger'>,
	SizeOf<'tooltip-trigger'>
>;
export { TooltipTrigger as Trigger };

export {
	Tooltip as Root,
	TooltipArrow as Arrow,
	TooltipContent as Content,
	TooltipShortcut as Shortcut,
	createTooltipController as createController
} from '@ui-sdk/svelte/tooltip';
export type {
	TooltipApi,
	TooltipArrowState,
	TooltipContentProps,
	TooltipContentState,
	TooltipController,
	TooltipOpenChangeReason,
	TooltipOptions,
	TooltipPayloadChangeReason,
	TooltipPrimitive,
	TooltipShortcutProps,
	TooltipShortcutState,
	TooltipTriggerProps,
	TooltipTriggerState
} from '@ui-sdk/svelte/tooltip';

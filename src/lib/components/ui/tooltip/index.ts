import './tooltip.css';

export {
	Tooltip,
	Tooltip as Root,
	TooltipArrow,
	TooltipArrow as Arrow,
	TooltipContent,
	TooltipContent as Content,
	TooltipShortcut,
	TooltipShortcut as Shortcut,
	TooltipTrigger,
	TooltipTrigger as Trigger,
	createTooltipController,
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

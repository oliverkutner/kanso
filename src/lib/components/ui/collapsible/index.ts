import './collapsible.css';

export {
	Collapsible as Root,
	CollapsiblePanel as Panel,
	CollapsibleTrigger as Trigger,
	createCollapsibleController as createController
} from '@ui-sdk/svelte/collapsible';
export type {
	CollapsibleApi,
	CollapsibleChangeOptions,
	CollapsibleController,
	CollapsibleOpenChangeReason,
	CollapsibleOptions,
	CollapsiblePanelProps,
	CollapsiblePanelState,
	CollapsiblePrimitive,
	CollapsibleState,
	CollapsibleTriggerProps,
	CollapsibleTriggerState
} from '@ui-sdk/svelte/collapsible';

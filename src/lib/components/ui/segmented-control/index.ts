import './segmented-control.css';

export {
	SegmentedControl as Root,
	SegmentedControlIndicator as Indicator,
	SegmentedControlItem as Item,
	createSegmentedControlController as createController
} from '@ui-sdk/svelte/segmented-control';
export type {
	SegmentedControlApi,
	SegmentedControlChangeOptions,
	SegmentedControlController,
	SegmentedControlDirection,
	SegmentedControlIndicatorProps,
	SegmentedControlIndicatorState,
	SegmentedControlItemProps,
	SegmentedControlItemState,
	SegmentedControlOptions,
	SegmentedControlOrientation,
	SegmentedControlPrimitive,
	SegmentedControlState,
	SegmentedControlValueChangeReason
} from '@ui-sdk/svelte/segmented-control';

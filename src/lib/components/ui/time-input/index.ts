import '../date-input/date-input.css';

export {
	TimeInput as Root,
	TimeInputSegment as Segment,
	createTimeInputController as createController
} from '@ui-sdk/svelte/time-input';
export type {
	HourCycle,
	TimeInputApi,
	TimeInputChangeOptions,
	TimeInputController,
	TimeInputGranularity,
	TimeInputOptions,
	TimeInputPrimitive,
	TimeInputSegmentData,
	TimeInputSegmentProps,
	TimeInputSegmentState,
	TimeInputSegmentType,
	TimeInputState,
	TimeInputValueChangeReason
} from '@ui-sdk/svelte/time-input';

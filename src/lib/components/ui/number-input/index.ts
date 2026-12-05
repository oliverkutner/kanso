import './number-input.css';

export {
	NumberInput as Root,
	NumberInputControl as Control,
	NumberInputDecrement as Decrement,
	NumberInputGroup as Group,
	NumberInputIncrement as Increment,
	NumberInputScrubArea as ScrubArea,
	NumberInputScrubAreaCursor as ScrubAreaCursor,
	createNumberInputController as createController
} from '@ui-sdk/svelte/number-input';
export type {
	NumberInputApi,
	NumberInputButtonProps,
	NumberInputButtonState,
	NumberInputChangeOptions,
	NumberInputController,
	NumberInputOptions,
	NumberInputPrimitive,
	NumberInputScrubAreaProps,
	NumberInputState,
	NumberInputValueChangeReason
} from '@ui-sdk/svelte/number-input';

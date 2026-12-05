import './slider.css';

export {
	Slider as Root,
	SliderControl as Control,
	SliderIndicator as Indicator,
	SliderThumb as Thumb,
	SliderTrack as Track,
	SliderValue as Value,
	createSliderController as createController
} from '@ui-sdk/svelte/slider';
export type {
	NumberFormat,
	SliderApi,
	SliderChangeOptions,
	SliderController,
	SliderOptions,
	SliderPrimitive,
	SliderState,
	SliderThumbProps,
	SliderThumbState,
	SliderValueChangeDetails,
	SliderValueChangeReason,
	SliderValueCommitDetails,
	SliderValueState
} from '@ui-sdk/svelte/slider';

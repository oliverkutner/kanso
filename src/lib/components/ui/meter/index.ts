import './meter.css';
import { MeterIndicator as UiMeterIndicator } from '@ui-sdk/svelte/meter';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

const MeterIndicator = UiMeterIndicator as Styled<
	typeof UiMeterIndicator,
	VariantOf<'meter-indicator'>,
	SizeOf<'meter-indicator'>
>;
export { MeterIndicator as Indicator };

export {
	Meter as Root,
	MeterLabel as Label,
	MeterTrack as Track,
	MeterValue as Value
} from '@ui-sdk/svelte/meter';
export type {
	MeterLabelDetails,
	MeterOptions,
	MeterPrimitive,
	MeterState,
	MeterValueState,
	NumberFormat
} from '@ui-sdk/svelte/meter';

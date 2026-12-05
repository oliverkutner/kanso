import './native-select.css';
import type { Component } from 'svelte';
import RawNativeSelect, { type NativeSelectProps } from './native-select.svelte';

/* A styled native <select>: the OS picker on phones, autofill and form posts for free, no JS. */
export const NativeSelect = RawNativeSelect as Component<
	NativeSelectProps,
	object,
	'ref' | 'value'
>;
export type { NativeSelectProps, NativeSelectSize } from './native-select.svelte';

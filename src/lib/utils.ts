import type { Component } from 'svelte';

export type WithElementRef<T, U extends Element = HTMLElement> = T & {
	ref?: U | null;
};

/*
 * Narrows a ui-sdk part's `data-variant` / `data-size` to the values its CSS styles.
 * A slot with no values gets `never`, so any value is a type error instead of a silent no-op.
 */
type WithoutModifiers<P> = {
	[K in keyof P as K extends 'data-variant' | 'data-size' ? never : K]: P[K];
};

export type Styled<C, V extends string = never, S extends string = never> =
	C extends Component<infer P, infer E, infer B>
		? Component<StyledProps<P, V, S>, E, Extract<B, keyof StyledProps<P, V, S> | ''>>
		: never;

type StyledProps<P, V extends string, S extends string> = WithoutModifiers<P> & {
	'data-variant'?: V;
	'data-size'?: S;
};

export async function copyToClipboard(text: string): Promise<boolean> {
	if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
		try {
			await navigator.clipboard.writeText(text);
			return true;
		} catch {
			return false;
		}
	}
	return false;
}

export function formatBytes(bytes: number, decimals = 1): string {
	if (bytes <= 0) return '0 B';
	const units = ['B', 'kB', 'MB', 'GB', 'TB'];
	const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
	const value = bytes / 1024 ** i;
	return `${i === 0 ? Math.round(value) : value.toFixed(decimals)} ${units[i]}`;
}

export function debounce<Args extends unknown[]>(
	fn: (...args: Args) => void,
	ms: number
): ((...args: Args) => void) & { cancel: () => void } {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const wrapped = (...args: Args) => {
		clearTimeout(timer);
		timer = setTimeout(() => fn(...args), ms);
	};
	wrapped.cancel = () => clearTimeout(timer);
	return wrapped;
}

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

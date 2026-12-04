export type WithElementRef<T, U extends Element = HTMLElement> = T & {
	ref?: U | null;
};

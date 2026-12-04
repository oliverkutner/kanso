// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

declare module 'svelte/elements' {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	interface HTMLAttributes<T> {
		'data-variant'?:
			| 'default'
			| 'secondary'
			| 'outline'
			| 'ghost'
			| 'destructive'
			| 'link'
			| 'underline'
			| (string & {});
		'data-size'?: 'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg' | (string & {});
	}

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	interface SVGAttributes<T> {
		'data-size'?: 'default' | 'sm' | 'lg' | (string & {});
	}
}

export {};

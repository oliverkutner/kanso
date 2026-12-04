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
			| 'primary'
			| 'solid'
			| 'secondary'
			| 'outline'
			| 'ghost'
			| 'soft'
			| 'dash'
			| 'destructive'
			| 'link'
			| 'underline'
			| 'muted'
			| (string & {});
		'data-size'?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'icon' | 'icon-sm' | 'icon-lg' | (string & {});
	}
}

export {};

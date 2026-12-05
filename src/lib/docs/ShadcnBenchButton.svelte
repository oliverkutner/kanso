<script lang="ts" module>
	const BASE =
		"focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

	const VARIANTS = {
		default: 'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
		destructive:
			'bg-destructive shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 text-white',
		outline:
			'bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 border',
		secondary: 'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80',
		ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
		link: 'text-primary underline-offset-4 hover:underline'
	} as const;

	const SIZES = {
		default: 'h-9 px-4 py-2 has-[>svg]:px-3',
		sm: 'h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5',
		lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
		icon: 'size-9'
	} as const;

	const CONFLICT_GROUP =
		/^((?:[a-z0-9-]+:)*)(bg|text|px|py|p|h|w|size|rounded|gap|border|shadow|opacity)-/;

	// Lightweight conflict resolver mirroring cn(tv(), className) without adding tailwind-merge to root deps.
	function mergeUtilityClasses(...parts: (string | undefined)[]): string {
		const tokens = parts.filter(Boolean).join(' ').split(/\s+/).filter(Boolean);
		const seen: Record<string, number> = Object.create(null) as Record<string, number>;
		const out: string[] = [];
		for (const token of tokens) {
			const match = CONFLICT_GROUP.exec(token);
			if (match) {
				const key = `${match[1]}${match[2]}`;
				const prev = seen[key];
				if (prev !== undefined) out[prev] = '';
				seen[key] = out.length;
			}
			out.push(token);
		}
		return out.filter(Boolean).join(' ');
	}
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant?: keyof typeof VARIANTS;
		size?: keyof typeof SIZES;
		class?: string;
		children?: Snippet;
	}

	let { variant = 'default', size = 'sm', class: className, children }: Props = $props();

	const mergedClass = $derived(
		mergeUtilityClasses(BASE, VARIANTS[variant], SIZES[size], className)
	);
</script>

<button type="button" class={mergedClass}>
	{@render children?.()}
</button>

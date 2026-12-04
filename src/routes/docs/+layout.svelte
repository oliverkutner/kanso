<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="mx-auto w-full max-w-[1140px] px-6 pt-14 pb-24 lg:px-12">
	{@render children()}
</div>

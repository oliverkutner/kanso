<script lang="ts">
	export interface TocItem {
		id: string;
		label: string;
		indent?: boolean;
	}

	interface Props {
		items: TocItem[];
	}

	let { items }: Props = $props();

	let activeId = $state('');

	$effect(() => {
		const ids = items.map((item) => item.id);
		activeId = ids[0] ?? '';

		const elements = ids
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		if (elements.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeId = entry.target.id;
						break;
					}
				}
			},
			{ rootMargin: '-12% 0px -70% 0px', threshold: 0 }
		);

		for (const el of elements) {
			observer.observe(el);
		}

		return () => observer.disconnect();
	});
</script>

<aside aria-label="On this page" class="hidden xl:sticky xl:top-16 xl:block xl:self-start">
	<p class="pb-3 text-xs font-medium text-muted-foreground">On this page</p>
	<nav class="flex flex-col border-l border-border">
		{#each items as item (item.id)}
			{@const isActive = activeId === item.id}
			<a
				href={`#${item.id}`}
				onclick={() => (activeId = item.id)}
				class={[
					'-ml-px border-l py-1.5 text-[13px] transition-colors',
					item.indent ? 'pl-6' : 'pl-3.5',
					isActive
						? 'border-foreground font-medium text-foreground'
						: 'border-transparent text-muted-foreground hover:border-border hover:text-foreground'
				]}
			>
				{item.label}
			</a>
		{/each}
	</nav>
</aside>

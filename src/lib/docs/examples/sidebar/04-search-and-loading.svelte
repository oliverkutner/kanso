<script module lang="ts">
	export const meta = {
		title: 'Search and Loading',
		description:
			'Sidebar.Input filters the menu; Sidebar.MenuSkeleton holds its place while items load.'
	};
</script>

<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import HashIcon from '@lucide/svelte/icons/hash';

	const channels = ['general', 'design', 'engineering', 'launches', 'random', 'support'];

	let query = $state('');
	let loading = $state(false);
	const shown = $derived(channels.filter((c) => c.includes(query.trim().toLowerCase())));

	function reload() {
		loading = true;
		setTimeout(() => (loading = false), 1500);
	}
</script>

<Sidebar.Provider cookieName={false} class="h-96 min-h-0 overflow-hidden border border-border">
	<Sidebar.Root label="Channels">
		<Sidebar.Header>
			<Sidebar.Input
				placeholder="Search channels"
				aria-label="Search channels"
				bind:value={query}
			/>
		</Sidebar.Header>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>Channels</Sidebar.GroupLabel>
				<Sidebar.Menu>
					{#if loading}
						{#each [1, 2, 3, 4] as n (n)}
							<Sidebar.MenuItem><Sidebar.MenuSkeleton showIcon /></Sidebar.MenuItem>
						{/each}
					{:else}
						{#each shown as channel (channel)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton>
									<HashIcon aria-hidden="true" />
									<span>{channel}</span>
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
						{:else}
							<li class="px-2 text-sm text-muted-foreground">No channels match.</li>
						{/each}
					{/if}
				</Sidebar.Menu>
			</Sidebar.Group>
		</Sidebar.Content>
	</Sidebar.Root>
	<Sidebar.Inset as="div" class="p-3">
		<Button data-variant="outline" data-size="sm" onclick={reload} pending={loading}>
			Reload channels
		</Button>
	</Sidebar.Inset>
</Sidebar.Provider>

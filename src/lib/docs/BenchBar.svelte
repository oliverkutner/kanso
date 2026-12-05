<script lang="ts">
	export interface BenchRow {
		id: string;
		label: string;
		sublabel?: string;
		value: number;
		display: string;
		detail?: string;
		badge?: string;
		highlight?: boolean;
		scaleValue?: number;
	}

	interface Props {
		rows: BenchRow[];
		unitHint?: string;
		compact?: boolean;
	}

	let { rows, unitHint = 'Lower is better', compact = false }: Props = $props();

	const max = $derived(Math.max(...rows.map((r) => r.scaleValue ?? r.value), 0.0001));
</script>

<div class="flex flex-col gap-3">
	<div class="flex flex-col gap-2.5">
		{#each rows as row (row.id)}
			{@const rawVal = row.scaleValue ?? row.value}
			{@const pct = rawVal <= 0 ? 0 : Math.max(1.5, Math.min(100, (rawVal / max) * 100))}
			<div
				class="grid grid-cols-1 gap-1.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-center sm:gap-3"
			>
				<div
					class="flex items-baseline justify-between gap-2 sm:flex-col sm:justify-center sm:gap-0"
				>
					<div class="flex items-center gap-1.5">
						<span
							class={[
								'text-sm leading-tight',
								row.highlight
									? 'font-semibold text-foreground'
									: 'font-normal text-muted-foreground'
							]}
						>
							{row.label}
						</span>
						{#if row.badge}
							<span
								class="border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] leading-none font-medium text-foreground"
							>
								{row.badge}
							</span>
						{/if}
					</div>
					{#if row.sublabel}
						<span class="font-mono text-[11px] leading-tight text-muted-foreground">
							{row.sublabel}
						</span>
					{/if}
				</div>

				<div class="flex items-center gap-3">
					<div
						class={[
							'relative flex-1 overflow-hidden border border-border/70 bg-muted/45',
							compact ? 'h-6' : 'h-8'
						]}
						aria-hidden="true"
					>
						<div class="pointer-events-none absolute inset-0 grid grid-cols-4">
							<span class="border-r border-dashed border-border/50"></span>
							<span class="border-r border-dashed border-border/50"></span>
							<span class="border-r border-dashed border-border/50"></span>
							<span></span>
						</div>
						<div
							class={[
								'kanso-bench-bar relative h-full origin-left',
								row.highlight ? 'bg-chart-1' : 'bg-chart-4'
							]}
							style:width="{pct}%"
						></div>
					</div>

					<div class="flex shrink-0 flex-col items-end text-right" style="min-width: 6.25rem;">
						<span
							class={[
								'font-mono text-xs leading-tight tabular-nums',
								row.highlight ? 'font-semibold text-foreground' : 'text-muted-foreground'
							]}
						>
							{row.display}
						</span>
						{#if row.detail}
							<span class="font-mono text-[10px] leading-tight text-muted-foreground tabular-nums">
								{row.detail}
							</span>
						{/if}
					</div>
				</div>
			</div>
		{/each}
	</div>

	{#if unitHint}
		<p class="font-mono text-[11px] text-muted-foreground">{unitHint}</p>
	{/if}
</div>

<style>
	.kanso-bench-bar {
		animation: kanso-bar-grow 320ms cubic-bezier(0.16, 1, 0.3, 1) both;
	}

	@keyframes kanso-bar-grow {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.kanso-bench-bar {
			animation: none;
		}
	}
</style>

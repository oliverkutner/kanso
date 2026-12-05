<script lang="ts">
	let modalEl = $state<HTMLDialogElement>();
	let enabled = $state(true);
	let region = $state('iad');
	let tab = $state<'overview' | 'logs'>('overview');
</script>

<div class="flex flex-col gap-4 p-4">
	<div class="flex items-center gap-2">
		<span class="badge badge-outline">Production</span>
		<button type="button" class="btn btn-primary btn-sm uppercase">Deploy</button>
		<button type="button" class="btn btn-outline btn-sm">Preview</button>
		<button type="button" class="btn btn-sm" onclick={() => modalEl?.showModal()}>Settings</button>
		<dialog bind:this={modalEl} class="modal">
			<div class="modal-box">
				<h3 class="text-lg font-bold">Project settings</h3>
				<p class="py-2 text-sm">Configure deployment preferences.</p>
				<div class="modal-action">
					<form method="dialog">
						<button class="btn btn-primary btn-sm">Done</button>
					</form>
				</div>
			</div>
		</dialog>
	</div>

	<label class="inline-flex items-center gap-3 text-sm">
		<span>Auto-deploy</span>
		<input type="checkbox" class="toggle toggle-sm" bind:checked={enabled} />
	</label>

	<select aria-label="Region" class="select select-bordered w-56" bind:value={region}>
		<option value="iad">US East (iad1)</option>
		<option value="fra">EU Central (fra1)</option>
		<option value="hnd">Asia Pacific (hnd1)</option>
	</select>

	<div class="flex flex-col gap-2">
		<div role="tablist" class="tabs tabs-box">
			<button
				type="button"
				role="tab"
				class="tab"
				class:tab-active={tab === 'overview'}
				onclick={() => (tab = 'overview')}
			>
				Overview
			</button>
			<button
				type="button"
				role="tab"
				class="tab"
				class:tab-active={tab === 'logs'}
				onclick={() => (tab = 'logs')}
			>
				Logs
			</button>
		</div>
		<div class="text-sm">{tab === 'overview' ? 'Overview panel' : 'Logs panel'}</div>
	</div>
</div>

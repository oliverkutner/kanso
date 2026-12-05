<script module lang="ts">
	export const meta = {
		title: 'Horizontal Roadmap',
		description: 'Set orientation="horizontal" with Left/Right roving arrow navigation.'
	};
</script>

<script lang="ts">
	import * as Timeline from '#lib/components/ui/timeline/index.js';
</script>

<Timeline.Root orientation="horizontal" loop={false} aria-label="Product roadmap" class="max-w-lg">
	<Timeline.Item status="complete">
		<Timeline.Marker />
		<Timeline.Connector />
		<Timeline.Title>Discovery</Timeline.Title>
		<Timeline.Time datetime="2026-01">Jan 2026</Timeline.Time>
	</Timeline.Item>
	<Timeline.Item status="complete">
		<Timeline.Marker />
		<Timeline.Connector />
		<Timeline.Title>Beta</Timeline.Title>
		<Timeline.Time datetime="2026-04">Apr 2026</Timeline.Time>
	</Timeline.Item>
	<Timeline.Item status="current">
		<Timeline.Marker />
		<Timeline.Connector />
		<Timeline.Title>GA Launch</Timeline.Title>
		<Timeline.Time datetime="2026-08">Aug 2026</Timeline.Time>
	</Timeline.Item>
	<Timeline.Item status="upcoming">
		<Timeline.Marker />
		<Timeline.Connector />
		<Timeline.Title>Enterprise</Timeline.Title>
		<Timeline.Time datetime="2026-11">Nov 2026</Timeline.Time>
	</Timeline.Item>
</Timeline.Root>

<script lang="ts">
	import * as Timeline from '#lib/components/ui/timeline/index.js';
</script>

<Timeline.Root aria-label="Deployment activity" class="max-w-md">
	<Timeline.Item status="complete">
		<Timeline.Marker />
		<Timeline.Connector />
		<Timeline.Title>Pull request #418 merged</Timeline.Title>
		<Timeline.Time datetime="2026-12-05T11:20">11:20 AM</Timeline.Time>
		<Timeline.Description>Ada merged cache invalidation into main.</Timeline.Description>
	</Timeline.Item>
	<Timeline.Item status="current">
		<Timeline.Marker />
		<Timeline.Connector />
		<Timeline.Title>Deployed to production</Timeline.Title>
		<Timeline.Time datetime="2026-12-05T11:32">11:32 AM</Timeline.Time>
		<Timeline.Description>Version 2.4.1 is live across all 35 regions.</Timeline.Description>
	</Timeline.Item>
	<Timeline.Item status="upcoming">
		<Timeline.Marker />
		<Timeline.Connector />
		<Timeline.Title>Post-release health check</Timeline.Title>
		<Timeline.Time datetime="2026-12-05T12:00">12:00 PM</Timeline.Time>
		<Timeline.Description>Automated error-rate and p95 latency verification.</Timeline.Description>
	</Timeline.Item>
</Timeline.Root>

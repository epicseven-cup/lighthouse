<script lang="ts">
	import Grid from '$lib/components/Grid.svelte'

	let { data } = $props()
</script>

<div class="event-page">
	<div class="event-header">
		<h1 class="event-title">{data.name}</h1>
		<p class="event-subtitle">Click and drag to mark your availability</p>
	</div>

	<Grid
		startDate={data.startDate}
		endDate={data.endDate}
		startTime={data.startTime}
		endTime={data.endTime}
		blockSize={data.blockSize}
		serverSlots={data.slots}
	/>
</div>

<style>
	.event-page {
		display: flex;
		flex-direction: column;
		gap: 24px;
	}

	.event-title {
		font-size: 1.75rem;
		font-weight: 700;
		letter-spacing: -0.03em;
	}

	.event-subtitle {
		font-size: 0.875rem;
		color: #888;
	}
</style>

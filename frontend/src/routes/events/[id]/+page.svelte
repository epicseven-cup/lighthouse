<script lang="ts">
	import Grid from '$lib/components/Grid.svelte'

	let { data } = $props()
</script>

<div class="event-page">
	<div class="event-header">
		<h1 class="event-title">{data.name}</h1>
		<p class="event-subtitle">Click and drag to mark your availability</p>
	</div>

	<Grid name={data.userName} />
</div>

<style>
	.event-page {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.event-title {
		font-size: 1.2rem;
		font-weight: 700;
	}

	.event-subtitle {
		font-size: 0.8rem;
		color: var(--text-secondary);
	}
</style>

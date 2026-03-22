<script lang="ts">
    import Block from "./Block.svelte";

	let {
		slots,
		dayIndex,
		slotCounts,
		name,
		hideOthers,
	}: {
		slots: Map<string, Set<string>>,
		dayIndex: number,
		slotCounts: number,
		name: string,
		hideOthers: boolean,
	} = $props()

	const daySlotIds: string[] = Array.from({length: slotCounts}, (_, i) => {
		return `${dayIndex}-${i}`
	})
</script>


<div class="day">
	{#each daySlotIds as id}
	{@const isSelected = slots.get(id)?.has(name) ?? false}
	<Block blockId={id} numberSelected={hideOthers ? (isSelected ? 1 : 0) : slots.get(id)?.size ?? 0} selected={isSelected}></Block>
	{/each}
</div>

<style>
	.day {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
</style>

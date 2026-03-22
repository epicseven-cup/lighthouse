<script lang="ts">
	// import { CalendarDateTime, CalendarDate } from '@internationalized/date'
	// let {
	// 	blockTime,
	// 	displayDate,
	// 	startTime = new CalendarDateTime(displayDate.year, displayDate.month, displayDate.day, 0, 0),
	// 	endTime = new CalendarDateTime(displayDate.year, displayDate.month, displayDate.day, 11, 59),
	// }: {
	// 	blockTime: 15 | 30 | 60,
	// 	displayDate: CalendarDate,
	// 	startTime: CalendarDateTime,
	// 	endTime: CalendarDateTime,
	// } = $props()

    import Block from "./Block.svelte";

	// const daySize: number = (12 * 60) / blockTime

	// let timeBlocks: CalendarDateTime[] = Array.from({length: daySize}, (_, i) => {
	// 	return startTime.add({minutes: i * blockTime})
	// })

	// TODO: accept onDown and onEnter from Grid and pass them to each Block
	// TODO: style the wrapper div as a vertical column that fills its space evenly

	let {
		slots,
		dayIndex,
		slotCounts,
	}: {
		slots: Map<string, string[]>,
		dayIndex: number,
		slotCounts: number
	} = $props()

	const daySlotIds: string[] = Array.from({length: slotCounts}, (_, i) => {
		return `${dayIndex}-${i}`
	})
</script>


<div>
	{#each daySlotIds ?? [] as id}
	<Block numberSelected={slots.get(id)?.length ?? 0} blockId={id} ></Block>
	{/each}
</div>

<style>
</style>

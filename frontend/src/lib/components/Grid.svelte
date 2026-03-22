<script lang="ts">
	// TODO: accept startDate, endDate, and blockSize (15 | 30 | 60) as props from the API data
	// TODO: derive the list of day columns from startDate to endDate
	// TODO: derive how many slots per day from blockSize

	// Mock — replace with derived values from props
	const dayColumns = ['Sun Mar 22', 'Mon Mar 23', 'Tue Mar 24', 'Wed Mar 25', 'Thu Mar 26', 'Fri Mar 27', 'Sat Mar 28']
	const slotCounts = 16 // 09:00–17:00 at 30min blocks
	const timeLabels = ['9am', '', '10am', '', '11am', '', '12pm', '', '1pm', '', '2pm', '', '3pm', '', '4pm', '']

	let { name }: {
		name: string
	} = $props()

	let slots = $state(new Map<string, string[]>([
		['0-0', ['Alice', 'Bob']], ['0-1', ['Alice', 'Bob', 'Carol']], ['0-2', ['Bob']], ['0-3', ['Alice', 'Bob', 'Carol', 'David']],
		['1-0', ['Alice', 'Carol', 'David']], ['1-1', ['Bob']], ['1-2', ['Alice', 'Bob', 'Carol', 'David', 'Eve']], ['1-3', ['Carol', 'David']],
		['2-0', ['Eve']], ['2-2', ['Alice', 'Bob', 'Carol', 'David']], ['2-3', ['Bob', 'Carol', 'David']],
		['3-1', ['Alice', 'David']], ['3-2', ['Alice', 'Bob', 'Carol', 'David', 'Eve']], ['3-3', ['Bob']],
		['4-0', ['Alice', 'Bob', 'Carol', 'Eve']], ['4-1', ['Alice', 'Carol', 'David']], ['4-3', ['Bob', 'Eve']],
		['5-0', ['Carol']], ['5-2', ['Alice', 'Bob', 'David']], ['5-3', ['Alice', 'Bob', 'Carol', 'David', 'Eve']],
		['6-1', ['Alice', 'Bob']], ['6-2', ['Bob', 'Carol', 'David', 'Eve']], ['6-3', ['Alice']],
	]))

	function onSelect(id: string, isSelect: boolean){
	    let participates = slots.get(id) ?? []

		if (isSelect) {
			participates.push(name)
		} else {
			participates.pop()
		}

	    slots.set(id, participates)
	}

	// TODO: drag-select — track whether the user is currently dragging and whether they're selecting or deselecting
	// TODO: onDown — called when the user presses down on a block, starts the drag
	// TODO: onEnter — called when the pointer enters a block during a drag, toggles that block
	// TODO: stop the drag when the pointer is released or leaves the grid
</script>

<div class="grid-wrapper">
	<div class="grid-header">
		<div class="time-gutter"></div>
		{#each dayColumns as day}
			{@const date = day.toDate('UTC')}
			<div class="day-header">
				<span class="day-name">{date.toLocaleDateString('en', { weekday: 'short' })}</span>
				<span class="day-date">{date.toLocaleDateString('en', { month: 'short', day: 'numeric' })}</span>
			</div>
		{/each}
	</div>

	<div class="grid-body">
		<div class="time-labels">
			{#each timeLabels as label}
				<div class="time-label">{label}</div>
			{/each}
		</div>

		{#each dayColumns as _, i}
			<Day slots={slots} dayIndex={i} slotCounts={slotCounts} />
		{/each}
	</div>
</div>

<style>
	.grid-wrapper {
		background: white;
		border: 1px solid #e5e5e5;
		border-radius: 10px;
		overflow: hidden;
		box-shadow: 0 1px 4px rgba(0,0,0,0.06);
		user-select: none;
	}

	.grid-header {
		display: flex;
		border-bottom: 1px solid #e5e5e5;
		background: #fafafa;
	}

	.time-gutter {
		width: 52px;
		flex-shrink: 0;
		border-right: 1px solid #e5e5e5;
	}

	.day-header {
		flex: 1;
		height: 52px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2px;
		border-right: 1px solid #e5e5e5;
	}

	.day-header:last-child {
		border-right: none;
	}

	.day-name {
		font-size: 0.7rem;
		font-weight: 700;
		color: #888;
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}

	.day-date {
		font-size: 0.8rem;
		font-weight: 500;
		color: #222;
	}

	.grid-body {
		display: flex;
	}

	.time-labels {
		width: 52px;
		flex-shrink: 0;
		display: flex;
		flex-direction: column;
		border-right: 1px solid #e5e5e5;
		padding: 4px 0;
		gap: 2px;
	}

	.time-label {
		height: 28px;
		display: flex;
		align-items: center;
		justify-content: flex-end;
		padding-right: 8px;
		font-size: 0.65rem;
		color: #888;
		font-variant-numeric: tabular-nums;
	}
</style>

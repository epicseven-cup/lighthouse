<script lang="ts">

	// TODO: accept onDown and onEnter callbacks from Grid for drag-select
	// TODO: wire up onpointerdown to onDown and onpointerenter to onEnter on the div
	// TODO: make it look clickable — add cursor pointer and user-select none to .block
	// TODO: add smooth hover and selection transition to .block
	// TODO: selected indicator isn't visible — fix the border approach in .selected
	// TODO: handle the zero-count case — add .select-count-0 with a background colour

	let isClicked: boolean = $state(false)
	let {
		numberSelected,
		blockId,
	}: {
		numberSelected: number
		blockId: string
	} = $props()


	let count: number = $derived(isClicked ? numberSelected + 1 : numberSelected)
	let colorClass: string = $derived(`select-count-${Math.min(count, 5)}`)
</script>

<div class:selected={isClicked} class="block {colorClass}">

</div>

<style>
	.block {
		width: 100%;
		height: 32px;
	}

	.selected {
		border-color: var(--block-selected-border);
	}

	.select-count-1 {
		background: var(--block-1)
	}

	.select-count-2 {
		background: var(--block-2)
	}

	.select-count-3 {
		background: var(--block-3)
	}

	.select-count-4 {
		background: var(--block-4)
	}

	.select-count-5 {
		background: var(--block-5)
	}

</style>

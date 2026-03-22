<script lang="ts">
    // TODO: make it look clickable — add cursor pointer and user-select none to .block
    // TODO: add smooth hover and selection transition to .block
    // TODO: selected indicator isn't visible — fix the border approach in .selected
    // TODO: handle the zero-count case — add .select-count-0 with a background colour

    let {
        blockId,
        numberSelected,
        selected,
    }: {
        blockId: string,
        numberSelected: number,
        selected: boolean,
    } = $props();

    let colorClass: string = $derived(`select-count-${Math.min(numberSelected, 5)}`);





</script>

<div data-block-id={blockId} role="button" tabindex="0" class:selected={selected} class="block {colorClass}"></div>

<style>
    .block {
        width: 100%;
        height: 24px;
        border: 1px solid var(--block-border);
        box-sizing: border-box;
    }

    .selected {
        border: 2px solid var(--block-selected-border);
    }

    .select-count-1 {
        background: var(--block-1);
    }

    .select-count-2 {
        background: var(--block-2);
    }

    .select-count-3 {
        background: var(--block-3);
    }

    .select-count-4 {
        background: var(--block-4);
    }

    .select-count-5 {
        background: var(--block-5);
    }
</style>

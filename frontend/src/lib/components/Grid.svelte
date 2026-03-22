<script lang="ts">
    import Day from "./Day.svelte";
    // TODO: accept startDate, endDate, and blockSize (15 | 30 | 60) as props from the API data
    // TODO: derive the list of day columns from startDate to endDate
    // TODO: derive how many slots per day from blockSize

    // Mock — replace with derived values from props
    const dayColumns = [
        "2026-03-22",
        "2026-03-23",
        "2026-03-24",
        "2026-03-25",
        "2026-03-26",
        "2026-03-27",
        "2026-03-28",
        "2026-03-29",
        "2026-03-30",
        "2026-03-31",
        "2026-04-01",
        "2026-04-02",
        "2026-04-03",
        "2026-04-04",
    ];
    const slotCounts = 16; // 09:00–17:00 at 30min blocks
    const timeLabels = [
        "9am",
        "",
        "10am",
        "",
        "11am",
        "",
        "12pm",
        "",
        "1pm",
        "",
        "2pm",
        "",
        "3pm",
        "",
        "4pm",
        "",
    ];

    let {
        name,
    }: {
        name: string;
    } = $props();

    let slots = $state(
        new Map<string, Set<string>>([
            ["0-0", new Set(["Alice", "Bob"])],
            ["0-1", new Set(["Alice", "Bob", "Carol"])],
            ["0-2", new Set(["Bob"])],
            ["0-3", new Set(["Alice", "Bob", "Carol", "David"])],
            ["1-0", new Set(["Alice", "Carol", "David"])],
            ["1-1", new Set(["Bob"])],
            ["1-2", new Set(["Alice", "Bob", "Carol", "David", "Eve"])],
            ["1-3", new Set(["Carol", "David"])],
            ["2-0", new Set(["Eve"])],
            ["2-2", new Set(["Alice", "Bob", "Carol", "David"])],
            ["2-3", new Set(["Bob", "Carol", "David"])],
            ["3-1", new Set(["Alice", "David"])],
            ["3-2", new Set(["Alice", "Bob", "Carol", "David", "Eve"])],
            ["3-3", new Set(["Bob"])],
            ["4-0", new Set(["Alice", "Bob", "Carol", "Eve"])],
            ["4-1", new Set(["Alice", "Carol", "David"])],
            ["4-3", new Set(["Bob", "Eve"])],
            ["5-0", new Set(["Carol"])],
            ["5-2", new Set(["Alice", "Bob", "David"])],
            ["5-3", new Set(["Alice", "Bob", "Carol", "David", "Eve"])],
            ["6-1", new Set(["Alice", "Bob"])],
            ["6-2", new Set(["Bob", "Carol", "David", "Eve"])],
            ["6-3", new Set(["Alice"])],
            ["7-0", new Set(["Alice", "Bob", "Carol"])],
            ["7-2", new Set(["David", "Eve"])],
            ["7-3", new Set(["Alice", "Carol", "Eve"])],
            ["8-1", new Set(["Bob", "David"])],
            ["8-2", new Set(["Alice", "Bob", "Carol", "David", "Eve"])],
            ["8-3", new Set(["Carol"])],
            ["9-0", new Set(["Alice", "Eve"])],
            ["9-1", new Set(["Bob", "Carol", "David"])],
            ["9-3", new Set(["Alice", "Bob"])],
            ["10-0", new Set(["Alice", "Bob", "Carol", "David"])],
            ["10-2", new Set(["Bob", "Eve"])],
            ["10-3", new Set(["Alice", "Carol", "David", "Eve"])],
            ["11-1", new Set(["Alice", "Bob"])],
            ["11-2", new Set(["Carol", "David", "Eve"])],
            ["11-3", new Set(["Bob"])],
            ["12-0", new Set(["Alice", "Carol"])],
            ["12-1", new Set(["Bob", "David", "Eve"])],
            ["12-3", new Set(["Alice", "Bob", "Carol"])],
            ["13-0", new Set(["David", "Eve"])],
            ["13-2", new Set(["Alice", "Bob", "Carol", "David"])],
            ["13-3", new Set(["Bob", "Eve"])],
        ]),
    );

    let hideOthers = $state(true);

    let isDragging: boolean = $state(false)
    // select -> true, delete -> false
    let dragAction: boolean = $state(true)

    let lastDragId: string = ""

    function getBlockId(e: PointerEvent) {
        const ele: HTMLElement = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement
        const id: string | undefined = ele.dataset.blockId

        return id

    }

    function onSelect(id: string) {
        const participates = new Set<string>(slots.get(id));
        if (dragAction) {
            participates.add(name);
        } else {
            participates.delete(name);
        }
        slots = new Map(slots);
        slots.set(id, participates);
        lastDragId = id;
    }



    function onClear() {
        slots = new Map(
            Array.from(slots.entries()).map(([id, participants]) => {
                const updated = new Set(participants);
                updated.delete(name);
                return [id, updated];
            })
        );
    }

    function onPointerDown(e: PointerEvent) {
        lastDragId = ""
        isDragging = true

        const id: string | undefined = getBlockId(e)

        if (!id) return

        dragAction = !(slots.has(id) && slots.get(id)?.has(name))
    }

    function onPointerUp() {
        isDragging = false
        lastDragId = ""
    }

    function onDrag(e: PointerEvent) {
        if (isDragging) {
            const id = getBlockId(e)
            if (!id || id === lastDragId) return
            onSelect(id)
        }
    }

</script>

<svelte:window onpointerup={onPointerUp} />
<div class="grid-wrapper">
    <div class="grid-toolbar">
        <label class="toggle-label">
            <span>Show others</span>
            <button
                role="switch"
                aria-checked={!hideOthers}
                class="toggle"
                class:on={!hideOthers}
                onclick={() => hideOthers = !hideOthers}
            >
                <span class="toggle-thumb"></span>
            </button>
        </label>
        <button onclick={onClear}>Clear</button>
    </div>
    <div class="grid-scroll">
        <div class="grid-header">
            <div class="time-gutter"></div>
            {#each dayColumns as day}
                {@const date = new Date(day + "T00:00:00Z")}
                <div class="day-header">
                    <span class="day-name"
                        >{date.toLocaleDateString("en", { weekday: "short", timeZone: "UTC" })}</span
                    >
                    <span class="day-date"
                        >{date.toLocaleDateString("en", {
                            month: "short",
                            day: "numeric",
                            timeZone: "UTC",
                        })}</span
                    >
                </div>
            {/each}
        </div>

        <div class="grid-body" onpointerdown={onPointerDown} onpointermove={onDrag}>
            <div class="time-labels">
                {#each timeLabels as label}
                    <div class="time-label">{label}</div>
                {/each}
            </div>

            {#each dayColumns as _, i}
                <Day slots={slots} dayIndex={i} slotCounts={slotCounts} name={name} hideOthers={hideOthers}/>
            {/each}
        </div>
    </div>
</div>

<style>
    .grid-wrapper {
        background: var(--surface);
        border: 1px solid var(--border);
        overflow: hidden;
        user-select: none;
    }

    .grid-scroll {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
    }

    .grid-toolbar {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 12px;
        padding: 6px 10px;
        border-bottom: 1px solid var(--border);
    }

    .grid-toolbar button {
        font-size: 0.72rem;
        padding: 2px 8px;
        border: 1px solid var(--border);
        border-radius: 3px;
        background: var(--surface-alt);
        color: var(--text-primary);
        cursor: pointer;
    }

    .toggle-label {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 0.72rem;
        color: var(--text-secondary);
        cursor: pointer;
        user-select: none;
    }

    .toggle {
        width: 32px;
        height: 18px;
        border-radius: 9999px;
        border: none;
        appearance: none;
        background: var(--border);
        cursor: pointer;
        padding: 0;
        position: relative;
        transition: background 0.2s;
        flex-shrink: 0;
    }

    .toggle.on {
        background: var(--block-selected-border);
    }

    .toggle-thumb {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: white;
        transition: left 0.2s;
    }

    .toggle.on .toggle-thumb {
        left: 16px;
    }

    .grid-header {
        display: flex;
        border-bottom: 1px solid var(--border);
        background: var(--surface-alt);
    }

    .time-gutter {
        width: 36px;
        flex-shrink: 0;
        border-right: 1px solid var(--border);
    }

    .day-header {
        flex: 1;
        height: 40px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        border-right: 1px solid var(--border);
    }

    .day-header:last-child {
        border-right: none;
    }

    .day-name {
        font-size: 0.7rem;
        font-weight: 700;
        color: var(--text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.06em;
    }

    .day-date {
        font-size: 0.8rem;
        font-weight: 500;
        color: var(--text-primary);
    }

    .grid-body {
        display: flex;
        touch-action: none;
    }

    .time-labels {
        width: 36px;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        border-right: 1px solid var(--border);
    }

    .time-label {
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 4px;
        font-size: 0.6rem;
        color: var(--text-secondary);
        font-variant-numeric: tabular-nums;
    }

</style>

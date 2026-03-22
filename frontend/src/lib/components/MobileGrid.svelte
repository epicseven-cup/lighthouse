<script lang="ts">
    import Day from "./Day.svelte";

    let {
        name,
        slots,
        slotCounts,
        dayColumns,
        timeLabels,
        hideOthers,
        onClear,
        onToggleHideOthers,
        isDragging,
        dragAction,
        lastDragId,
        onSelect,
        onPointerUp,
    }: {
        name: string;
        slots: Map<string, Set<string>>;
        slotCounts: number;
        dayColumns: string[];
        timeLabels: string[];
        hideOthers: boolean;
        onClear: () => void;
        onToggleHideOthers: () => void;
        isDragging: boolean;
        dragAction: boolean;
        lastDragId: string;
        onSelect: (id: string) => void;
        onPointerUp: () => void;
    } = $props();

    let currentDayIndex = $state(0);
    let swipeStartX = 0;
    let swipeStartY = 0;

    function prevDay() {
        if (currentDayIndex > 0) currentDayIndex--;
    }

    function nextDay() {
        if (currentDayIndex < dayColumns.length - 1) currentDayIndex++;
    }

    function dayHasSelection(dayIndex: number): boolean {
        return Array.from({length: slotCounts}, (_, i) => `${dayIndex}-${i}`)
            .some(id => slots.get(id)?.has(name));
    }

    function getBlockId(e: PointerEvent): string | undefined {
        const ele = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement;
        return ele?.dataset.blockId;
    }

    function onPointerDown(e: PointerEvent) {
        swipeStartX = e.clientX;
        swipeStartY = e.clientY;
        lastDragId = "";
        const id = getBlockId(e);
        if (id) {
            dragAction = !(slots.has(id) && slots.get(id)?.has(name));
        }
    }

    function onPointerUpMobile(e: PointerEvent) {
        const dx = e.clientX - swipeStartX;
        const dy = e.clientY - swipeStartY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
            if (dx < 0) nextDay();
            else prevDay();
        }
        onPointerUp();
    }

    function onDrag(e: PointerEvent) {
        if (isDragging) {
            const id = getBlockId(e);
            if (!id || id === lastDragId) return;
            onSelect(id);
        }
    }
</script>

<div class="grid-wrapper">
    <div class="grid-toolbar">
        <button onclick={onToggleHideOthers}>
            {hideOthers ? "Show others" : "Hide others"}
        </button>
        <button onclick={onClear}>Clear</button>
    </div>

    {@const mobileDate = new Date(dayColumns[currentDayIndex] + "T00:00:00Z")}
    <div class="mobile-nav">
        <button class="nav-arrow" onclick={prevDay} disabled={currentDayIndex === 0}>‹</button>
        <div class="mobile-day-title">
            <span class="day-name">{mobileDate.toLocaleDateString("en", { weekday: "long", timeZone: "UTC" })}</span>
            <span class="day-date">{mobileDate.toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</span>
        </div>
        <button class="nav-arrow" onclick={nextDay} disabled={currentDayIndex === dayColumns.length - 1}>›</button>
    </div>

    <div class="mobile-day-dots">
        {#each dayColumns as _, i}
            <button
                class="day-dot"
                class:active={i === currentDayIndex}
                class:has-selection={dayHasSelection(i)}
                onclick={() => currentDayIndex = i}
                aria-label="Day {i + 1}"
            ></button>
        {/each}
    </div>

    <div class="mobile-body" onpointerdown={onPointerDown} onpointermove={onDrag} onpointerup={onPointerUpMobile}>
        <div class="time-labels">
            {#each timeLabels as label}
                <div class="time-label">{label}</div>
            {/each}
        </div>
        <Day slots={slots} dayIndex={currentDayIndex} slotCounts={slotCounts} name={name} hideOthers={hideOthers}/>
    </div>
</div>

<style>
    .grid-wrapper {
        background: var(--surface);
        border: 1px solid var(--border);
        overflow: hidden;
        user-select: none;
    }

    .grid-toolbar {
        display: flex;
        justify-content: flex-end;
        padding: 4px 8px;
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

    .mobile-nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 6px 8px;
        border-bottom: 1px solid var(--border);
        background: var(--surface-alt);
    }

    .mobile-day-title {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1px;
    }

    .mobile-day-title .day-name {
        font-size: 0.65rem;
        font-weight: 700;
        color: var(--text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.06em;
    }

    .mobile-day-title .day-date {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--text-primary);
    }

    .nav-arrow {
        width: 36px;
        height: 36px;
        font-size: 1.4rem;
        line-height: 1;
        border: 1px solid var(--border);
        border-radius: 4px;
        background: var(--surface);
        color: var(--text-primary);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .nav-arrow:disabled {
        opacity: 0.25;
        cursor: default;
    }

    .mobile-day-dots {
        display: flex;
        justify-content: center;
        gap: 4px;
        padding: 6px 8px;
        border-bottom: 1px solid var(--border);
        flex-wrap: wrap;
    }

    .day-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        border: none;
        background: var(--border);
        cursor: pointer;
        padding: 0;
        position: relative;
    }

    .day-dot.active {
        background: var(--text-primary);
    }

    .day-dot.has-selection::after {
        content: '';
        position: absolute;
        bottom: -3px;
        left: 50%;
        transform: translateX(-50%);
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--block-selected-border);
    }

    .mobile-body {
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

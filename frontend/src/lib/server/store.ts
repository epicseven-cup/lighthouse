// In-memory event store — resets on server restart

export interface Event {
	id: string
	name: string
	startDate: string
	endDate: string
	startTime: string
	endTime: string
	blockSize: 15 | 30 | 60
	slots: Record<string, string[]>
}

export const events: Record<string, Event> = {
	// Pre-seeded mock event — use id "mock" to test without creating one first
	mock: {
		id: 'mock',
		name: 'Team Sync',
		startDate: '2026-03-22',
		endDate: '2026-03-28',
		startTime: '09:00',
		endTime: '17:00',
		blockSize: 30,
		slots: {
			'0-0': ['Alice', 'Bob'],
			'0-1': ['Alice', 'Bob', 'Carol'],
			'0-2': ['Bob'],
			'1-0': ['Alice', 'Carol', 'David'],
			'1-1': ['Alice'],
			'2-3': ['Bob', 'Carol', 'David', 'Eve'],
			'3-2': ['Alice', 'David'],
			'4-0': ['Carol'],
		},
	},
}

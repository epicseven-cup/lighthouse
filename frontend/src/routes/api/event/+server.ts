import { json } from '@sveltejs/kit'
import type { RequestHandler } from './$types'
import { events } from '$lib/server/store'

// POST body: { name, startDate, endDate, startTime, endTime, blockSize }
// Returns the created event with its generated id
export const POST: RequestHandler = async ({ request }) => {
	const body = await request.json()

	// TODO: validate incoming fields
	const id = crypto.randomUUID()

	events[id] = {
		id,
		name: body.name,
		startDate: body.startDate,
		endDate: body.endDate,
		startTime: body.startTime,
		endTime: body.endTime,
		blockSize: body.blockSize,
		slots: {},
	}

	return json(events[id], { status: 201 })
}

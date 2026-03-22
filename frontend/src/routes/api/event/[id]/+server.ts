import { json, error } from '@sveltejs/kit'
import type { RequestHandler } from './$types'
import { events } from '$lib/server/store'

// NOTE: all dates/times are in UTC — frontend is responsible for converting to local timezone before display

export const GET: RequestHandler = ({ params }) => {
	const event = events[params.id]
	if (!event) error(404, 'Event not found')
	return json(event)
}

// POST body: { name: string, slots: string[] }
// Replaces the user's selections entirely — removes them from all slots, then adds them to the submitted ones
export const POST: RequestHandler = async ({ params, request }) => {
	const event = events[params.id]
	if (!event) error(404, 'Event not found')

	const { name, slots } = await request.json()

	// Remove user from all slots
	for (const key of Object.keys(event.slots)) {
		event.slots[key] = event.slots[key].filter((n) => n !== name)
	}

	// Add user to submitted slots
	for (const key of slots) {
		if (!event.slots[key]) event.slots[key] = []
		event.slots[key].push(name)
	}

	return json({ ok: true })
}

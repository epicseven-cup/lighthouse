export async function load( {fetch, params }) {
    const res = await fetch(`/api/event/${params.id}`)

    const data = await res.json()

    return data ?? {}
}
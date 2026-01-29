import Link from '#server/models/link'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const doc = await Link.create(body)
  return doc
})

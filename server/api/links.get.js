import Link from '#server/models/link'

export default defineEventHandler(async (event) => {
  const { pid, cid } = getQuery(event)
  const filter = pid && cid ? { pid, cid } : {}
  return await Link.find(filter)
})

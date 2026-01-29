import Website from '#server/models/website'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)
  
  const doc = await Website.update(id, body)
  return doc
})

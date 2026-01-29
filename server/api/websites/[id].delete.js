import Website from '#server/models/website'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  await Website.delete(id)
  return { success: true }
})

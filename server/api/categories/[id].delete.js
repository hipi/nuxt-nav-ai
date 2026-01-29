import Category from '#server/models/category'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  await Category.delete(id)
  return { success: true }
})

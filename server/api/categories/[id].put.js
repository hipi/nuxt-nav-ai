import Category from '#server/models/category'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  console.log(id)
  const body = await readBody(event)
  
  const doc = await Category.update(id, body)
  return doc
})

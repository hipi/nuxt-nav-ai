import Category from '#server/models/category'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const { withChildren } = getQuery(event)
  
  let category
  if (withChildren === 'true') {
    category = await Category.findWithChildren(id)
  } else {
    category = await Category.findById(id)
  }
  
  if (!category) {
    throw createError({
      statusCode: 404,
      statusMessage: '分类不存在'
    })
  }
  
  return category
})

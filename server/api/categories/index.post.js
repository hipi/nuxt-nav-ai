import Category from '#server/models/category'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  // 验证必填字段
  if (!body.name) {
    throw createError({
      statusCode: 400,
      statusMessage: '分类名称不能为空'
    })
  }
  
  // 生成唯一ID
  if (!body.id) {
    body.id = body.parent_id 
      ? `${body.parent_id}-${Date.now()}`
      : `cat-${Date.now()}`
  }
  
  const doc = await Category.create(body)
  return doc
})

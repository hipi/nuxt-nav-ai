import Website from '#server/models/website'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  // 验证必填字段
  if (!body.title || !body.href || !body.category_id) {
    throw createError({
      statusCode: 400,
      statusMessage: '标题、链接地址和分类不能为空'
    })
  }
  
  const doc = await Website.create(body)
  return doc
})

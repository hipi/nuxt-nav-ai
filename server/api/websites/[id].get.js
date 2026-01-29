import Website from '#server/models/website'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const website = await Website.findById(id)
  
  if (!website) {
    throw createError({
      statusCode: 404,
      statusMessage: '网址不存在'
    })
  }
  
  // 可选：增加访问量
  const { track } = getQuery(event)
  if (track === 'true') {
    await Website.incrementViews(id)
    website.views = (website.views || 0) + 1
  }
  
  return website
})

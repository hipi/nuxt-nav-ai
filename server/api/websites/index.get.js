import Website from '#server/models/website'

export default defineEventHandler(async (event) => {
  const { category_id, search, page = 1, limit = 24, visible } = getQuery(event)

  const filter = {}

  // visible: 'true' 只返回显示的, 'false' 只返回隐藏的, 不传返回所有
  if (visible !== undefined) {
    filter.visible = visible === 'true'
  }

  if (category_id) {
    filter.category_id = category_id
  }

  if (search) {
    filter.search = search
  }

  // 分页参数
  const offset = (page - 1) * limit
  filter.limit = parseInt(limit)
  filter.offset = offset

  const [websites, total] = await Promise.all([
    Website.find(filter),
    Website.count({
      category_id: filter.category_id,
      visible: filter.visible,
      search: filter.search
    })
  ])

  return {
    data: websites,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      totalPages: Math.ceil(total / limit)
    }
  }
})

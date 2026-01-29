export function useWebsites() {
  // 获取网址列表
  const fetchWebsites = async (params = {}) => {
    const query = new URLSearchParams()
    if (params.category_id) query.append('category_id', params.category_id)
    if (params.search) query.append('search', params.search)
    if (params.page) query.append('page', params.page)
    if (params.limit) query.append('limit', params.limit)
    // visible: true 只返回显示的，false 只返回隐藏的，不传返回所有
    if (params.visible !== undefined) query.append('visible', params.visible ? 'true' : 'false')

    const url = `/api/websites?${query.toString()}`
    return await $fetch(url)
  }

  // 获取网址详情
  const fetchWebsiteById = async (id, track = false) => {
    const url = track ? `/api/websites/${id}?track=true` : `/api/websites/${id}`
    return await $fetch(url)
  }

  // 创建网址
  const createWebsite = async (data) => {
    return await $fetch('/api/websites', {
      method: 'POST',
      body: data
    })
  }

  // 更新网址
  const updateWebsite = async (id, data) => {
    return await $fetch(`/api/websites/${id}`, {
      method: 'PUT',
      body: data
    })
  }

  // 删除网址
  const deleteWebsite = async (id) => {
    return await $fetch(`/api/websites/${id}`, {
      method: 'DELETE'
    })
  }

  // 按分类获取网址（用于首页展示）
  const fetchWebsitesByCategory = async (categoryId, limit = 24) => {
    const result = await fetchWebsites({
      category_id: categoryId,
      limit,
      visible: true
    })
    return result.data || []
  }

  return {
    fetchWebsites,
    fetchWebsiteById,
    createWebsite,
    updateWebsite,
    deleteWebsite,
    fetchWebsitesByCategory
  }
}

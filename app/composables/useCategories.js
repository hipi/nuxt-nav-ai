export function useCategories() {
  // 获取分类列表（树形结构）
  const { data: categories, refresh: refreshCategories, pending } = useFetch('/api/categories?tree=true', {
    key: 'categories-tree',
    default: () => []
  })

  // 获取所有分类（扁平列表）
  const { data: flatCategories, refresh: refreshFlatCategories } = useFetch('/api/categories', {
    key: 'categories-flat',
    default: () => []
  })

  // 获取一级分类
  const parentCategories = computed(() => {
    if (!categories.value) return []
    return categories.value.filter(cat => !cat.parent_id)
  })

  // 根据ID获取分类
  const getCategoryById = (id) => {
    if (!flatCategories.value) return null
    return flatCategories.value.find(cat => cat.id === id)
  }

  // 获取子分类
  const getChildrenByParentId = (parentId) => {
    if (!flatCategories.value) return []
    return flatCategories.value.filter(cat => cat.parent_id === parentId)
  }

  // 创建分类
  const createCategory = async (data) => {
    return await $fetch('/api/categories', {
      method: 'POST',
      body: data
    })
  }

  // 更新分类
  const updateCategory = async (id, data) => {
    return await $fetch(`/api/categories/${id}`, {
      method: 'PUT',
      body: data
    })
  }

  // 删除分类
  const deleteCategory = async (id) => {
    return await $fetch(`/api/categories/${id}`, {
      method: 'DELETE'
    })
  }

  return {
    categories,
    flatCategories,
    parentCategories,
    pending,
    refreshCategories,
    refreshFlatCategories,
    getCategoryById,
    getChildrenByParentId,
    createCategory,
    updateCategory,
    deleteCategory
  }
}

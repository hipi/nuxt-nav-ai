import Category from '#server/models/category'

export default defineEventHandler(async (event) => {
  const { tree, parent_id } = getQuery(event)
  
  // 返回树形结构
  if (tree === 'true') {
    return await Category.findTree()
  }
  
  // 返回指定父分类下的子分类
  if (parent_id !== undefined) {
    return await Category.find({ parent_id: parent_id || null })
  }
  
  // 返回所有分类
  return await Category.find()
})

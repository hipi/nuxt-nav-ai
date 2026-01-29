import Nav from '#server/models/nav'
import Category from '#server/models/category'
import Link from '#server/models/link'

export default defineEventHandler(async () => {
  const navs = await Nav.find({})
  const cats = await Category.find({})
  const links = await Link.find({ visible: true })

  // 手动排序
  navs.sort((a, b) => (a.sort || 0) - (b.sort || 0))
  cats.sort((a, b) => (a.sort || 0) - (b.sort || 0))
  links.sort((a, b) => (a.sort || 0) - (b.sort || 0))

  return navs.map(n => ({
    ...n.toObject(),
    category: cats.filter(c => c.pid === n.id).map(c => ({
      ...c.toObject(),
      links: links.filter(l => l.cid === c.id)
    }))
  }))
})

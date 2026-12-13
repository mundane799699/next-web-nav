import type { FlatNavCategory, NavLink } from "@/types/nav"

function matchScore(item: NavLink, category: FlatNavCategory, query: string) {
  const title = item.title.trim().toLowerCase()
  if (title === query) return 6
  if (title.startsWith(query)) return 5
  if (title.includes(query)) return 4
  if (category.title.toLowerCase().includes(query) || category.sectionTitle.toLowerCase().includes(query)) return 3
  if (item.link.toLowerCase().includes(query)) return 2
  if (item.desc?.toLowerCase().includes(query)) return 1
  return 0
}

/** 跨分类排序，同分时保留导航顺序。各字段独立匹配，避免跨字段拼出无关结果。 */
export function searchNav(categories: readonly FlatNavCategory[], search: string) {
  const query = search.trim().toLowerCase()
  if (!query) return []

  return categories
    .flatMap((category) => category.items.map((item) => ({ category, item, score: matchScore(item, category, query) })))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
}

import type { FlatNavCategory, NavSection } from "@/types/nav"
import { isNavGroup } from "@/types/nav"

import { aiCodingSection } from "./nav/ai-coding"
import { demandDiscoverySection } from "./nav/demand-discovery"
import { deployOpsSection } from "./nav/deploy-ops"
import { devToolsSection } from "./nav/dev-tools"
import { directoriesSection } from "./nav/directories"
import { gamesSection } from "./nav/games"
import { growthSeoSection } from "./nav/growth-seo"
import { inspirationSection } from "./nav/inspiration"
import { learningSection } from "./nav/learning"
import { networkEnvSection } from "./nav/network-env"
import { uiDesignSection } from "./nav/ui-design"

export type {
  FlatNavCategory,
  NavCategory,
  NavGroupSection,
  NavIconName,
  NavLeafSection,
  NavLink,
  NavLinkRel,
  NavSection,
  NavUrl
} from "@/types/nav"
export { isNavGroup, NAV_ICON_NAMES } from "@/types/nav"

export const siteConfig = {
  name: "独立掘金网",
  url: "https://indiegolden.com",
  description:
    "独立掘金网 - 独立开发者出海导航站，精选需求挖掘、SEO优化、外链建设、UI设计、代码模板、API供应商、支付接入等实用工具与资源，助你从零打造盈利的独立产品。",
  logo: "/logo.png",
  links: {
    twitter: "https://x.com/mundane799699",
    chromeExtension: "https://chromewebstore.google.com/detail/indiegolden/lpnmgbkmnodaignjkcehgfbjhmooofif"
  },
  contact: {
    email: "zfyoung799699@gmail.com",
    wechatQr: "/weixin.jpg",
    wechatAlt: "kk想当程序员"
  }
} as const

export type SiteConfig = typeof siteConfig

/**
 * 顶级导航树（数组顺序即侧边栏与主内容区的展示顺序）。
 * - 独立分类（NavLeafSection）：直接挂载 items，侧边栏点击直达
 * - 二级分组（NavGroupSection）：挂载 children，侧边栏手风琴展开
 */
export const navSections: readonly NavSection[] = [
  demandDiscoverySection,
  gamesSection,
  inspirationSection,
  devToolsSection,
  aiCodingSection,
  uiDesignSection,
  growthSeoSection,
  deployOpsSection,
  networkEnvSection,
  learningSection,
  directoriesSection
]

interface NavIndex {
  categories: readonly FlatNavCategory[]
  categoryById: ReadonlyMap<string, FlatNavCategory>
}

const RESERVED_ANCHOR_IDS = new Set(["main", "contact"])

function buildNavIndex(sections: readonly NavSection[]): NavIndex {
  const categories: FlatNavCategory[] = []
  const categoryById = new Map<string, FlatNavCategory>()
  const seenSectionIds = new Set<string>()
  const groupIds = new Set<string>()

  for (const section of sections) {
    if (seenSectionIds.has(section.id)) {
      throw new Error(`重复的顶级导航 id: "${section.id}"`)
    }
    seenSectionIds.add(section.id)

    if (isNavGroup(section)) {
      groupIds.add(section.id)
    }

    const sectionCategories = isNavGroup(section)
      ? section.children
      : [{ id: section.id, title: section.title, items: section.items }]

    for (const category of sectionCategories) {
      if (RESERVED_ANCHOR_IDS.has(category.id)) {
        throw new Error(`分类 id "${category.id}" 与页面保留锚点冲突`)
      }
      if (categoryById.has(category.id)) {
        throw new Error(`重复的分类 id: "${category.id}"`)
      }

      const flatCategory: FlatNavCategory = {
        ...category,
        sectionId: section.id,
        sectionTitle: section.title
      }
      categories.push(flatCategory)
      categoryById.set(category.id, flatCategory)
    }
  }

  for (const groupId of groupIds) {
    if (categoryById.has(groupId)) {
      throw new Error(`分组 id "${groupId}" 与分类 id 冲突`)
    }
  }

  return { categories, categoryById }
}

const navIndex = buildNavIndex(navSections)

/** 按展示顺序拍平后的全部分类（模块加载时预计算一次，供主内容区与搜索复用） */
export const navCategories: readonly FlatNavCategory[] = navIndex.categories

/** 按分类 id O(1) 查找分类详情 */
export const getCategoryById = (categoryId: string): FlatNavCategory | undefined =>
  navIndex.categoryById.get(categoryId)

/** 按分类 id O(1) 查找所属顶级导航 id */
export const getSectionIdByCategoryId = (categoryId: string): string | undefined =>
  getCategoryById(categoryId)?.sectionId

/** 侧边栏一级导航支持的 Lucide 图标名（与 components/sidebar.tsx 强绑定，编译期校验） */
export const NAV_ICON_NAMES = [
  "Lightbulb",
  "Gamepad2",
  "Copy",
  "Code2",
  "Bot",
  "Palette",
  "Megaphone",
  "Rocket",
  "Globe",
  "GraduationCap",
  "Compass"
] as const

export type NavIconName = (typeof NAV_ICON_NAMES)[number]

/** 合法的导航链接或站内资源路径 */
export type NavUrl = `https://${string}` | `http://${string}` | `/${string}`

/** 外链 SEO 关系策略（默认不填表示普通编辑推荐 dofollow，仅附加 noopener 并保留 Referrer） */
export type NavLinkRel = "nofollow" | "sponsored"

/** 单个导航站点条目 */
export interface NavLink {
  /** 站点名称 */
  title: string
  /** 站点链接 */
  link: NavUrl
  /** 站点描述 */
  desc?: string
  /** 站点图标路径（通常位于 public/icons/ 下） */
  icon?: NavUrl
  /** 额外提示标签（展示提示文案与快捷复制按钮，如微信打开提示） */
  tip?: string
  /** 外链 SEO 策略：返佣/推广标 "sponsored"，不背书资源标 "nofollow"，默认 dofollow */
  rel?: NavLinkRel
  /** 是否附加 utm_source（默认按外链规则自动判断；设为 true/false 可手动覆盖） */
  utm?: boolean
}

/** 单个分类区块：包含唯一标识、标题与一组导航站点 */
export interface NavCategory {
  /** 分类唯一标识（kebab-case，用于 DOM 锚点、URL hash 与 React key） */
  id: string
  /** 分类标题 */
  title: string
  /** 分类下的站点列表 */
  items: readonly NavLink[]
}

/** 独立的一级分类（无二级子分类，侧边栏点击直接滚动定位） */
export interface NavLeafSection extends NavCategory {
  /** 侧边栏一级图标 */
  icon: NavIconName
  children?: never
}

/** 包含二级子分类的一级分组（侧边栏手风琴展开/收起） */
export interface NavGroupSection {
  /** 分组唯一标识（kebab-case，全站唯一） */
  id: string
  /** 分组标题 */
  title: string
  /** 侧边栏一级图标 */
  icon: NavIconName
  /** 二级分类列表（至少 1 项） */
  children: readonly [NavCategory, ...NavCategory[]]
  items?: never
}

/** 顶级导航节点：显式区分独立分类（leaf）与二级分组（group） */
export type NavSection = NavLeafSection | NavGroupSection

/** 拍平后的分类视图（携带所属顶级导航元信息，供主内容区、侧边栏联动与搜索复用） */
export interface FlatNavCategory extends NavCategory {
  /** 所属顶级导航 id（独立分类时等于自身 id） */
  sectionId: string
  /** 所属顶级导航标题（独立分类时等于自身 title） */
  sectionTitle: string
}

/** 类型守卫：判断顶级导航节点是否为包含子分类的分组 */
export const isNavGroup = (section: NavSection): section is NavGroupSection =>
  "children" in section && Array.isArray(section.children)

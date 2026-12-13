const assert = require("node:assert/strict")
const test = require("node:test")
const { searchNav } = require("../lib/nav-search.ts")

const categories = [
  {
    id: "tools",
    title: "其他工具",
    sectionTitle: "模仿对象",
    items: [
      { title: "Traffic.cv", link: "https://traffic.cv", desc: "Compare a new visitor analysis" },
      { title: "案例", link: "https://example.org", desc: "用 Canva 制作的图片" },
      { title: "模板", link: "https://example.org/canva" },
      { title: "使用 Canva", link: "https://example.org/tutorial" },
      { title: "Canva Showcase", link: "https://example.org/showcase" }
    ]
  },
  {
    id: "design",
    title: "UI 设计与生成",
    sectionTitle: "UI设计",
    items: [
      { title: "Canva", link: "https://www.canva.com" },
      { title: "v0 by Vercel", link: "https://v0.app" }
    ]
  }
]

const titles = (query) => searchNav(categories, query).map(({ item }) => item.title)

test("跨分类搜索先匹配完整站名，再按前缀、标题包含、网址和描述排序", () => {
  assert.deepEqual(titles("  CANva "), ["Canva", "Canva Showcase", "使用 Canva", "模板", "案例"])
  assert.deepEqual(titles("v0"), ["v0 by Vercel"])
})

test("分类和分组均可搜索，同分时保留导航顺序", () => {
  assert.deepEqual(titles("设计与生成"), ["Canva", "v0 by Vercel"])
  assert.deepEqual(titles("UI设计"), ["Canva", "v0 by Vercel"])
})

test("不拼接不同字段或不连续字符，空查询返回空列表", () => {
  assert.deepEqual(titles("cvaa"), [])
  assert.deepEqual(titles("Canva UI"), [])
  assert.deepEqual(titles("  "), [])
})

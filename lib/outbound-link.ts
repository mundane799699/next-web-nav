import { siteConfig, type NavLink } from "@/config/site"

const UTM_SOURCE = new URL(siteConfig.url).hostname

/**
 * 平台/内容托管域名：作者通常无法查看站点级 UTM，且部分平台对额外 query 参数敏感，
 * 默认不自动附加 utm_source（仍可通过单条记录的 utm: true 显式覆盖）。
 */
const UTM_SKIP_DOMAINS = [
  "mp.weixin.qq.com",
  "github.com",
  "x.com",
  "twitter.com",
  "bilibili.com",
  "youtube.com",
  "youtu.be",
  "feishu.cn",
  "notion.so",
  "notion.site",
  "reddit.com",
  "v2ex.com",
  "okjike.com",
  "okjk.co",
  "news.ycombinator.com",
  "pinterest.com",
  "huggingface.co",
  "trends.google.com",
  "crxsoso.com"
] as const

const isExternalUrl = (link: string): boolean => /^https?:\/\//i.test(link)

const isSkippedUtmHost = (hostname: string): boolean => {
  const lower = hostname.toLowerCase()
  return UTM_SKIP_DOMAINS.some((domain) => lower === domain || lower.endsWith(`.${domain}`))
}

/**
 * 生成外链跳转 URL：
 * - 自动为独立工具/产品官网附加 utm_source=indiegolden.com
 * - 跳过站内相对路径、已有 utm_source、带 hash 路由/锚点以及平台内容域名
 */
export function buildOutboundHref(item: Pick<NavLink, "link" | "utm">): string {
  if (!isExternalUrl(item.link) || item.utm === false) {
    return item.link
  }

  let url: URL
  try {
    url = new URL(item.link)
  } catch {
    return item.link
  }

  if (url.searchParams.has("utm_source")) {
    return item.link
  }

  if (item.utm !== true) {
    // 跳过带 hash（如 SPA #/register、#wechat_redirect）及大平台内容页
    if (url.hash || isSkippedUtmHost(url.hostname)) {
      return item.link
    }
  }

  url.searchParams.set("utm_source", UTM_SOURCE)
  return url.toString()
}

/**
 * 生成外链 rel 属性：
 * - 绝不加 noreferrer，保留 HTTP Referer 让目标站长识别来源
 * - 始终附带 noopener 保障新标签页安全
 * - 按条目策略附带 sponsored / nofollow
 */
export function buildOutboundRel(item: Pick<NavLink, "link" | "rel">): string | undefined {
  if (!isExternalUrl(item.link)) {
    return undefined
  }
  if (item.rel === "sponsored") {
    return "sponsored nofollow noopener"
  }
  if (item.rel === "nofollow") {
    return "nofollow noopener"
  }
  return "noopener"
}

export function getOutboundLinkProps(item: Pick<NavLink, "link" | "rel" | "utm">) {
  return {
    href: buildOutboundHref(item),
    rel: buildOutboundRel(item)
  }
}

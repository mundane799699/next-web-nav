#!/usr/bin/env node

import fs from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"
import { createRequire } from "node:module"
import readline from "node:readline/promises"
import { parseArgs } from "node:util"
import { fileURLToPath } from "node:url"

const require = createRequire(import.meta.url)
const ts = require("typescript")
const prettier = require("prettier")

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const NAV_DIR = path.join(ROOT_DIR, "config", "nav")
const ICONS_DIR = path.join(ROOT_DIR, "public", "icons")

const REQUEST_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
}

const IMAGE_HEADERS = {
  "User-Agent": REQUEST_HEADERS["User-Agent"],
  Accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8"
}

const TRACKING_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref"]

function printHelp() {
  console.log(`用法:
  pnpm add-site <url> [options]

示例:
  pnpm add-site https://newsiteradar.app
  pnpm add-site newsiteradar.app --to demand-discovery
  pnpm add-site https://newsiteradar.app --to 需求挖掘 --top
  pnpm add-site https://newsiteradar.app --dry-run
  pnpm add-site https://newsiteradar.app --print-only --copy

选项:
  -t, --to <id|标题>      直接写入指定分类（支持分类 id 或中文标题）
      --top               插入到分类列表开头（默认追加到末尾）
      --rel <strategy>    附加 SEO 策略：nofollow 或 sponsored
      --no-utm            显式标记 utm: false
      --no-download       不下载图标到 public/icons/
      --dry-run           仅拉取并预览结果（不下载图标、不写入文件）
      --print-only        下载图标并打印代码片段，不进入交互写入
  -c, --copy              将生成的 NavLink 代码片段复制到剪贴板（macOS）
  -h, --help              查看帮助`)
}

function normalizeInputUrl(raw) {
  const trimmed = raw.trim()
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  const url = new URL(withProtocol)
  for (const param of TRACKING_PARAMS) {
    url.searchParams.delete(param)
  }
  const serialized = url.toString()
  // 根路径去掉末尾斜杠，与项目内 config/nav/*.ts 风格保持一致
  if (url.pathname === "/" && !url.search && !url.hash) {
    return serialized.replace(/\/$/, "")
  }
  return serialized
}

function normalizeForDupCheck(raw) {
  if (!/^https?:\/\//i.test(raw)) return raw
  try {
    const url = new URL(raw)
    const host = url.hostname.toLowerCase().replace(/^www\./, "")
    const pathname = url.pathname.replace(/\/+$/, "")
    return `${host}${pathname}${url.search}`
  } catch {
    return raw
  }
}

function decodeHtmlEntities(input) {
  if (!input) return ""
  const named = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&apos;": "'",
    "&nbsp;": " ",
    "&mdash;": "—",
    "&ndash;": "–",
    "&middot;": "·",
    "&hellip;": "…",
    "&copy;": "©",
    "&reg;": "®",
    "&trade;": "™"
  }
  return input
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = Number.parseInt(hex, 16)
      return Number.isFinite(code) ? String.fromCodePoint(code) : _
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number.parseInt(dec, 10)
      return Number.isFinite(code) ? String.fromCodePoint(code) : _
    })
    .replace(/&[a-z]+;/gi, (entity) => named[entity.toLowerCase()] ?? entity)
}

function cleanText(input) {
  return decodeHtmlEntities(input || "")
    .replace(/\s+/g, " ")
    .trim()
}

function parseAttributes(tag) {
  const attrs = {}
  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
  // 跳过标签名本身
  const body = tag.replace(/^<\s*[a-zA-Z0-9:-]+/, "").replace(/\/?\s*>$/, "")
  let match
  while ((match = attrRe.exec(body)) !== null) {
    const key = match[1].toLowerCase()
    const val = match[2] ?? match[3] ?? match[4] ?? ""
    attrs[key] = val
  }
  return attrs
}

function detectCharset(contentType, rawBytes) {
  const headerMatch = contentType?.match(/charset\s*=\s*["']?([^;"'\s]+)/i)
  if (headerMatch) return headerMatch[1].toLowerCase()
  const headAscii = Buffer.from(rawBytes.slice(0, 4096)).toString("latin1")
  const metaMatch =
    headAscii.match(/<meta[^>]+charset\s*=\s*["']?([^"'\s/>;]+)/i) ||
    headAscii.match(/content\s*=\s*["'][^"']*charset\s*=\s*([^"'\s;]+)/i)
  return metaMatch ? metaMatch[1].toLowerCase() : "utf-8"
}

function decodeHtmlBuffer(buffer, contentType) {
  const charset = detectCharset(contentType, buffer)
  try {
    return new TextDecoder(charset).decode(buffer)
  } catch {
    return new TextDecoder("utf-8").decode(buffer)
  }
}

function isBotChallengePage(status, headers, title, html) {
  if (headers.get("cf-mitigated") === "challenge") return true
  if ((status === 403 || status === 503) && /just a moment|attention required|verify you are human/i.test(title)) {
    return true
  }
  if (/cf-browser-verification|challenges\.cloudflare\.com\/turnstile/i.test(html) && !title) {
    return true
  }
  return false
}

function extractMetadata(html, finalUrl) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  const rawTitle = cleanText(titleMatch?.[1] ?? "")

  const metas = new Map()
  const metaTagRe = /<meta\b[^>]*>/gi
  let m
  while ((m = metaTagRe.exec(html)) !== null) {
    const attrs = parseAttributes(m[0])
    const key = (attrs.name || attrs.property || "").toLowerCase()
    if (key && attrs.content && !metas.has(key)) {
      metas.set(key, cleanText(attrs.content))
    }
  }

  const ogTitle = metas.get("og:title") || metas.get("twitter:title") || ""
  const title = rawTitle || ogTitle
  const desc = metas.get("description") || metas.get("og:description") || metas.get("twitter:description") || ""

  // 收集并按清晰度排序图标候选
  const iconCandidates = []
  const linkTagRe = /<link\b[^>]*>/gi
  while ((m = linkTagRe.exec(html)) !== null) {
    const attrs = parseAttributes(m[0])
    const rel = (attrs.rel || "").toLowerCase().trim()
    const href = attrs.href?.trim()
    if (!href) continue
    if (!/\b(icon|shortcut icon|apple-touch-icon|apple-touch-icon-precomposed)\b/.test(rel)) {
      continue
    }
    let resolved
    try {
      resolved = new URL(href, finalUrl).toString()
    } catch {
      continue
    }

    const type = (attrs.type || "").toLowerCase()
    const sizes = (attrs.sizes || "").toLowerCase()
    const sizeMatch = sizes.match(/(\d+)\s*x\s*(\d+)/)
    const sizeNum = sizeMatch ? Number.parseInt(sizeMatch[1], 10) : 0

    let score = 10
    if (type.includes("svg") || /\.svg(\?|$)/i.test(resolved)) {
      score = 100
    } else if (rel.includes("apple-touch-icon")) {
      score = 80 + Math.min(sizeNum, 256) / 10
    } else if (sizeNum >= 64) {
      score = 70 + Math.min(sizeNum, 256) / 10
    } else if (type.includes("png") || /\.png(\?|$)/i.test(resolved)) {
      score = 50 + sizeNum / 10
    } else if (/\.webp(\?|$)/i.test(resolved)) {
      score = 45
    } else if (/\.ico(\?|$)/i.test(resolved)) {
      score = 30
    }

    iconCandidates.push({ url: resolved, score })
  }

  iconCandidates.sort((a, b) => b.score - a.score)

  const origin = new URL(finalUrl).origin
  const hostname = new URL(finalUrl).hostname
  const seen = new Set()
  const dedupedIcons = []
  const pushUnique = (u) => {
    if (!seen.has(u)) {
      seen.add(u)
      dedupedIcons.push(u)
    }
  }

  for (const c of iconCandidates) pushUnique(c.url)
  pushUnique(`${origin}/favicon.ico`)
  pushUnique(`https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=128`)

  return { title, ogTitle, desc, iconCandidates: dedupedIcons }
}

function detectImageExtension(buffer, contentType, url) {
  if (!buffer || buffer.length < 24) return null

  const ct = (contentType || "").toLowerCase()
  const headText = buffer.subarray(0, 512).toString("utf8").trimStart()

  // 拒绝明显是 HTML 错误页的内容
  if (/^<!doctype\s+html|^<html\b/i.test(headText) || ct.includes("text/html")) {
    return null
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
    return ".png"
  }
  // ICO / CUR: 00 00 01 00 或 00 00 02 00
  if (buffer[0] === 0x00 && buffer[1] === 0x00 && (buffer[2] === 0x01 || buffer[2] === 0x02) && buffer[3] === 0x00) {
    return ".ico"
  }
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return ".jpg"
  }
  // GIF: GIF87a / GIF89a
  if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x38) {
    return ".gif"
  }
  // WEBP: RIFF....WEBP
  if (buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP") {
    return ".webp"
  }
  // SVG
  if ((headText.startsWith("<svg") || headText.startsWith("<?xml")) && /<svg[\s>]/i.test(buffer.toString("utf8"))) {
    return ".svg"
  }

  if (ct.includes("svg")) return ".svg"
  if (ct.includes("png")) return ".png"
  if (ct.includes("x-icon") || ct.includes("vnd.microsoft.icon")) return ".ico"
  if (ct.includes("webp")) return ".webp"
  if (ct.includes("jpeg") || ct.includes("jpg")) return ".jpg"
  if (/\.ico(\?|$)/i.test(url)) return ".ico"

  return null
}

async function fetchPageMetadata(targetUrl) {
  const response = await fetch(targetUrl, {
    headers: REQUEST_HEADERS,
    redirect: "follow",
    signal: AbortSignal.timeout(15000)
  })

  const finalUrl = response.url || targetUrl
  const contentType = response.headers.get("content-type") || ""
  const buffer = Buffer.from(await response.arrayBuffer())
  const html = decodeHtmlBuffer(buffer, contentType)

  const extracted = extractMetadata(html, finalUrl)
  if (isBotChallengePage(response.status, response.headers, extracted.title, html)) {
    return {
      ok: false,
      reason: `目标站点启用了访问校验（HTTP ${response.status}），无法自动拉取标题与描述，请手动补充`,
      finalUrl,
      title: "",
      ogTitle: "",
      desc: "",
      iconCandidates: [
        `${new URL(finalUrl).origin}/favicon.ico`,
        `https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(finalUrl).hostname)}&sz=128`
      ]
    }
  }

  if (!response.ok) {
    return {
      ok: false,
      reason: `页面请求返回 HTTP ${response.status}`,
      finalUrl,
      ...extracted
    }
  }

  return { ok: true, finalUrl, ...extracted }
}

async function downloadIcon(iconCandidates, hostname, { dryRun, noDownload }) {
  const safeHost = hostname.toLowerCase().replace(/[^a-z0-9.-]/g, "_")

  for (const iconUrl of iconCandidates) {
    try {
      const res = await fetch(iconUrl, {
        headers: IMAGE_HEADERS,
        redirect: "follow",
        signal: AbortSignal.timeout(10000)
      })
      if (!res.ok) continue
      const buffer = Buffer.from(await res.arrayBuffer())
      const ext = detectImageExtension(buffer, res.headers.get("content-type"), iconUrl)
      if (!ext) continue

      const filename = `${safeHost}${ext}`
      const diskPath = path.join(ICONS_DIR, filename)
      const publicPath = `/icons/${filename}`

      if (!dryRun && !noDownload) {
        fs.mkdirSync(ICONS_DIR, { recursive: true })
        fs.writeFileSync(diskPath, buffer)
      }

      return {
        iconPath: publicPath,
        diskPath,
        sourceUrl: iconUrl,
        sizeBytes: buffer.length,
        saved: !dryRun && !noDownload
      }
    } catch {
      // 尝试下一个候选图标
    }
  }

  return null
}

// 加载当前站点的分类清单与对应源文件，用于查重与 AST 写入
function loadSiteCatalog() {
  const cache = new Map()
  function loadTs(filePath) {
    const abs = path.resolve(filePath)
    if (cache.has(abs)) return cache.get(abs).exports
    const mod = { exports: {} }
    cache.set(abs, mod)
    const code = fs.readFileSync(abs, "utf8")
    const out = ts.transpileModule(code, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
    const localRequire = (spec) => {
      let target
      if (spec.startsWith("@/")) {
        target = path.resolve(ROOT_DIR, `${spec.slice(2)}.ts`)
      } else if (spec.startsWith(".")) {
        target = path.resolve(path.dirname(abs), `${spec}.ts`)
      } else {
        return require(spec)
      }
      return loadTs(target)
    }
    new Function("exports", "module", "require", out)(mod.exports, mod, localRequire)
    return mod.exports
  }

  const { navCategories } = loadTs(path.join(ROOT_DIR, "config", "site.ts"))

  // 建立 categoryId -> 所在 config/nav/*.ts 文件路径映射
  const categoryFileMap = new Map()
  for (const file of fs.readdirSync(NAV_DIR)) {
    if (!file.endsWith(".ts")) continue
    const fullPath = path.join(NAV_DIR, file)
    const content = fs.readFileSync(fullPath, "utf8")
    const sf = ts.createSourceFile(fullPath, content, ts.ScriptTarget.Latest, true)
    const visit = (node) => {
      if (ts.isObjectLiteralExpression(node)) {
        let idValue = null
        let hasItems = false
        for (const prop of node.properties) {
          if (!ts.isPropertyAssignment(prop)) continue
          const propName = prop.name.getText(sf).replace(/^["']|["']$/g, "")
          if (propName === "id" && ts.isStringLiteral(prop.initializer)) {
            idValue = prop.initializer.text
          }
          if (propName === "items" && ts.isArrayLiteralExpression(prop.initializer)) {
            hasItems = true
          }
        }
        if (idValue && hasItems) {
          categoryFileMap.set(idValue, fullPath)
        }
      }
      ts.forEachChild(node, visit)
    }
    visit(sf)
  }

  return { navCategories, categoryFileMap }
}

function findDuplicates(navCategories, targetUrl) {
  const normalizedTarget = normalizeForDupCheck(targetUrl)
  const matches = []
  for (const cat of navCategories) {
    for (const item of cat.items) {
      if (normalizeForDupCheck(item.link) === normalizedTarget) {
        matches.push({ category: cat, item })
      }
    }
  }
  return matches
}

function formatNavLinkObject(entry) {
  const lines = ["{"]
  lines.push(`  title: ${JSON.stringify(entry.title)},`)
  if (entry.icon) lines.push(`  icon: ${JSON.stringify(entry.icon)},`)
  if (entry.desc) lines.push(`  desc: ${JSON.stringify(entry.desc)},`)
  lines.push(`  link: ${JSON.stringify(entry.link)},`)
  if (entry.rel) lines.push(`  rel: ${JSON.stringify(entry.rel)},`)
  if (entry.utm === false) lines.push(`  utm: false,`)
  // 去掉最后一个字段的尾随逗号以符合 Prettier 配置
  lines[lines.length - 1] = lines[lines.length - 1].replace(/,$/, "")
  lines.push("}")
  return lines.join("\n")
}

async function insertEntryIntoCategory(filePath, categoryId, entry, { top }) {
  const sourceText = fs.readFileSync(filePath, "utf8")
  const sf = ts.createSourceFile(filePath, sourceText, ts.ScriptTarget.Latest, true)

  let targetItemsArray = null
  const visit = (node) => {
    if (targetItemsArray) return
    if (ts.isObjectLiteralExpression(node)) {
      let idValue = null
      let itemsArray = null
      for (const prop of node.properties) {
        if (!ts.isPropertyAssignment(prop)) continue
        const propName = prop.name.getText(sf).replace(/^["']|["']$/g, "")
        if (propName === "id" && ts.isStringLiteral(prop.initializer)) {
          idValue = prop.initializer.text
        }
        if (propName === "items" && ts.isArrayLiteralExpression(prop.initializer)) {
          itemsArray = prop.initializer
        }
      }
      if (idValue === categoryId && itemsArray) {
        targetItemsArray = itemsArray
        return
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)

  if (!targetItemsArray) {
    throw new Error(`未在 ${path.relative(ROOT_DIR, filePath)} 中找到分类 "${categoryId}" 的 items 数组`)
  }

  const snippet = formatNavLinkObject(entry)
  const elements = targetItemsArray.elements
  let updated

  if (elements.length === 0) {
    const insertPos = targetItemsArray.getStart(sf) + 1
    updated = `${sourceText.slice(0, insertPos)}\n${snippet}\n${sourceText.slice(insertPos)}`
  } else if (top) {
    const firstStart = elements[0].getStart(sf)
    updated = `${sourceText.slice(0, firstStart)}${snippet},\n${sourceText.slice(firstStart)}`
  } else {
    const lastEnd = elements[elements.length - 1].getEnd()
    updated = `${sourceText.slice(0, lastEnd)},\n${snippet}${sourceText.slice(lastEnd)}`
  }

  const prettierConfig = (await prettier.resolveConfig(filePath)) || {}
  const formatted = await prettier.format(updated, { ...prettierConfig, filepath: filePath })
  fs.writeFileSync(filePath, formatted, "utf8")
}

function resolveCategory(navCategories, query) {
  const q = query.trim()
  if (!q) return null

  // 序号匹配（1-based）
  if (/^\d+$/.test(q)) {
    const idx = Number.parseInt(q, 10) - 1
    if (idx >= 0 && idx < navCategories.length) return navCategories[idx]
  }

  const lower = q.toLowerCase()
  return (
    navCategories.find((c) => c.id.toLowerCase() === lower) ||
    navCategories.find((c) => c.title.toLowerCase() === lower) ||
    navCategories.find((c) => c.id.toLowerCase().includes(lower) || c.title.toLowerCase().includes(lower)) ||
    null
  )
}

function copyToClipboard(text) {
  try {
    execFileSync("pbcopy", [], { input: text })
    return true
  } catch {
    return false
  }
}

async function promptInteractiveWrite(navCategories, categoryFileMap, entry, defaultTop) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  try {
    console.log("\n可选分类列表：")
    navCategories.forEach((cat, index) => {
      const label = cat.sectionTitle === cat.title ? cat.title : `${cat.sectionTitle} / ${cat.title}`
      console.log(`  ${String(index + 1).padStart(2, " ")}. ${label} (${cat.id})`)
    })

    const answer = (await rl.question("\n是否直接写入分类？输入序号 / id / 关键词（直接回车跳过）: ")).trim()
    if (!answer) return

    const category = resolveCategory(navCategories, answer)
    if (!category) {
      console.log(`未匹配到分类 "${answer}"，已跳过写入。`)
      return
    }

    const customTitle = (await rl.question(`标题 [回车保持: ${entry.title}]: `)).trim()
    const customDesc = (await rl.question(`描述 [回车保持: ${entry.desc || "(空)"}]: `)).trim()
    const posAnswer = (
      await rl.question(`插入位置 [1=末尾(默认), 2=开头]${defaultTop ? " (已指定 --top)" : ""}: `)
    ).trim()

    const finalEntry = {
      ...entry,
      title: customTitle || entry.title,
      desc: customDesc || entry.desc || undefined
    }
    const insertTop = posAnswer === "2" || (posAnswer === "" && defaultTop)

    const targetFile = categoryFileMap.get(category.id)
    if (!targetFile) {
      throw new Error(`未找到分类 ${category.id} 对应的文件`)
    }

    await insertEntryIntoCategory(targetFile, category.id, finalEntry, { top: insertTop })
    console.log(
      `\n✅ 已写入 ${path.relative(ROOT_DIR, targetFile)} -> [${category.id}] ${category.title}（${insertTop ? "开头" : "末尾"}）`
    )
  } finally {
    rl.close()
  }
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      to: { type: "string", short: "t" },
      top: { type: "boolean", default: false },
      rel: { type: "string" },
      "no-utm": { type: "boolean", default: false },
      "no-download": { type: "boolean", default: false },
      "dry-run": { type: "boolean", default: false },
      "print-only": { type: "boolean", default: false },
      copy: { type: "boolean", short: "c", default: false },
      help: { type: "boolean", short: "h", default: false }
    }
  })

  if (values.help || positionals.length === 0) {
    printHelp()
    process.exit(values.help ? 0 : 1)
  }

  if (values.rel && values.rel !== "nofollow" && values.rel !== "sponsored") {
    console.error(`❌ 无效的 --rel 参数: "${values.rel}"（仅支持 nofollow 或 sponsored）`)
    process.exit(1)
  }

  const { navCategories, categoryFileMap } = loadSiteCatalog()
  let targetCategory = null
  if (values.to) {
    targetCategory = resolveCategory(navCategories, values.to)
    if (!targetCategory) {
      console.error(`❌ 未找到分类 "${values.to}"。可用 id：${navCategories.map((c) => c.id).join(", ")}`)
      process.exit(1)
    }
  }

  const snippets = []

  for (const rawUrl of positionals) {
    let normalizedUrl
    try {
      normalizedUrl = normalizeInputUrl(rawUrl)
    } catch {
      console.error(`❌ 无效的 URL: ${rawUrl}`)
      continue
    }

    const hostname = new URL(normalizedUrl).hostname
    console.log(`\n🔍 正在抓取: ${normalizedUrl}`)

    const duplicates = findDuplicates(navCategories, normalizedUrl)
    if (duplicates.length > 0) {
      for (const dup of duplicates) {
        console.log(
          `⚠️  已存在相同链接: [${dup.category.id}] ${dup.category.title} -> "${dup.item.title}" (${dup.item.link})`
        )
      }
    }

    let meta
    try {
      meta = await fetchPageMetadata(normalizedUrl)
    } catch (err) {
      console.warn(`⚠️  页面抓取失败: ${err instanceof Error ? err.message : String(err)}`)
      meta = {
        ok: false,
        finalUrl: normalizedUrl,
        title: hostname,
        ogTitle: "",
        desc: "",
        iconCandidates: [
          `${new URL(normalizedUrl).origin}/favicon.ico`,
          `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=128`
        ]
      }
    }

    if (!meta.ok && meta.reason) {
      console.warn(`⚠️  ${meta.reason}`)
    }

    const iconResult = values["no-download"]
      ? null
      : await downloadIcon(meta.iconCandidates, hostname, {
          dryRun: values["dry-run"],
          noDownload: false
        })

    const entry = {
      title: meta.title || hostname,
      icon: iconResult?.iconPath,
      desc: meta.desc || undefined,
      link: normalizedUrl,
      rel: values.rel,
      utm: values["no-utm"] ? false : undefined
    }

    console.log(`  Title : ${entry.title}`)
    if (meta.ogTitle && meta.ogTitle !== entry.title) {
      console.log(`  OG名  : ${meta.ogTitle}`)
    }
    console.log(`  Desc  : ${entry.desc || "(未抓到描述)"}`)
    if (iconResult) {
      const sizeKb = (iconResult.sizeBytes / 1024).toFixed(1)
      const saveHint = iconResult.saved ? `已保存到 public${iconResult.iconPath}` : "未落盘（dry-run / no-download）"
      console.log(`  Icon  : ${iconResult.iconPath} (${sizeKb} KB, ${saveHint})`)
      console.log(`  来源  : ${iconResult.sourceUrl}`)
    } else {
      console.log("  Icon  : (未找到可用图标)")
    }

    const snippet = formatNavLinkObject(entry)
    snippets.push(snippet)
    console.log("\n可直接使用的 NavLink 配置：\n")
    console.log(snippet)

    if (targetCategory && !values["dry-run"]) {
      const targetFile = categoryFileMap.get(targetCategory.id)
      await insertEntryIntoCategory(targetFile, targetCategory.id, entry, { top: values.top })
      console.log(
        `\n✅ 已自动写入 ${path.relative(ROOT_DIR, targetFile)} -> [${targetCategory.id}] ${targetCategory.title}（${values.top ? "开头" : "末尾"}）`
      )
    } else if (!values["dry-run"] && !values["print-only"] && positionals.length === 1 && process.stdin.isTTY) {
      await promptInteractiveWrite(navCategories, categoryFileMap, entry, values.top)
    }
  }

  if (values.copy && snippets.length > 0) {
    const joined = snippets.join(",\n")
    if (copyToClipboard(joined)) {
      console.log("\n📋 已复制到剪贴板")
    } else {
      console.warn("\n⚠️  剪贴板复制失败（仅支持 macOS pbcopy）")
    }
  }
}

main().catch((err) => {
  console.error("❌ 执行失败:", err)
  process.exit(1)
})

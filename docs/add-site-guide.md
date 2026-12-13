# 站点收录脚本使用指南与后续优化建议

本项目提供零额外依赖的 CLI 脚本 `scripts/add-site.mjs`（通过 `pnpm add-site` 调用），用于输入域名或链接后自动拉取目标站点的 `title`、`desc`、`icon`，查重并直接写入对应分类的配置文件。

---

## 一、快速上手

### 常用命令

```bash
# 1. 最常用：抓取元信息 + 下载图标到 public/icons/ + 打印配置，并交互选择分类写入
pnpm add-site https://newsiteradar.app

# 2. 一步到位：直接写入指定分类（支持分类 id 或中文标题；--top 插到开头，默认追加末尾）
pnpm add-site newsiteradar.app --to demand-discovery --top
pnpm add-site https://newsiteradar.app -t 需求挖掘

# 3. 仅抓取预览（不下载图标、不修改任何文件）
pnpm add-site https://newsiteradar.app --dry-run

# 4. 只下载图标 + 打印/复制代码片段，不进入交互写入（支持一次传入多个 URL）
pnpm add-site https://a.com https://b.com --print-only --copy

# 5. 带特殊 SEO 标记写入（如返佣或敏感资源）
pnpm add-site https://example.com --to network-env --rel sponsored --no-utm
```

### 参数说明

| 参数 | 简写 | 说明 |
| --- | --- | --- |
| `--to <id\|标题>` | `-t` | 直接写入指定分类，支持分类 `id`（如 `demand-discovery`）或中文标题（如 `需求挖掘`） |
| `--top` | — | 插入到目标分类的开头（默认追加到末尾） |
| `--rel <strategy>` | — | 附加外链 SEO 策略：`nofollow` 或 `sponsored`（默认不填即 `dofollow` + `noopener`，保留 Referrer） |
| `--no-utm` | — | 显式标记 `utm: false`，跳过自动附加 `utm_source=indiegolden.com` |
| `--no-download` | — | 不下载图标到 `public/icons/`，生成的条目也不写入 `icon` 字段 |
| `--dry-run` | — | 仅抓取并预览结果（不下载图标、不写入文件） |
| `--print-only` | — | 下载图标并打印代码片段，不进入交互式分类选择 |
| `--copy` | `-c` | 将生成的 `NavLink` 代码片段复制到剪贴板（macOS `pbcopy`） |
| `--help` | `-h` | 查看命令行帮助 |

---

## 二、脚本内置能力

1. **URL 规范化与全站自动查重**
   - 支持省略协议（如直接输入 `newsiteradar.app`），自动去除误粘贴的 `utm_*` / `ref` 参数及根路径末尾斜杠。
   - 自动扫描全站 `config/nav/*.ts`（忽略 `www.` 与末尾斜杠差异），若链接已收录会提示所在分类与现有标题。
2. **高质量图标发现、魔数校验与自动落盘**
   - 优先按清晰度排序挑选图标：`SVG > 高清 apple-touch-icon / PNG (≥64px) > 普通 icon > /favicon.ico > Google Favicon (128px)`。
   - 校验响应二进制魔数（PNG / ICO / SVG / WebP / JPEG / GIF），自动拒绝 404 或 HTML 错误页，按真实格式保存到 `public/icons/<hostname>.<ext>`。
3. **中文优先与稳健解析**
   - 请求头带 `Accept-Language: zh-CN`，优先获取中文站点文案；支持 UTF-8 / GBK 编码检测及 HTML 实体解码。
   - 遇到 Cloudflare / 反爬校验页（如 `Just a moment...`）会自动识别并提示手动补充，不会将校验页标题写入配置。
4. **AST 精准写入与自动格式化**
   - 复用项目自带的 `typescript` 编译器解析目标 `config/nav/*.ts` 的 AST，精准定位分类对应的 `items` 数组插入条目，随后调用项目 `prettier` 配置自动格式化，避免破坏原有代码结构。
5. **外链 SEO 与 UTM 自动联动**
   - 写入配置时无需手动拼 `utm_source`。渲染阶段由 `lib/outbound-link.ts` 统一处理：
     - 独立产品/工具官网自动附带 `?utm_source=indiegolden.com`（微信、GitHub、X、B站、飞书、Notion、站内相对路径及带 hash 路由的链接自动跳过）。
     - `rel` 统一保留 Referrer（绝不加 `noreferrer`），按条目策略输出 `noopener`、`nofollow noopener` 或 `sponsored nofollow noopener`。

---

## 三、后续优化建议（Roadmap）

### 1. 在「配套浏览器插件」中增加「开发者一键收录 / 复制」按钮（体验上限最高）

- **痛点**：部分海外站启用了 Cloudflare 盾或纯客户端 JS 渲染 `<title>` / `<meta>`，本地 Node `fetch` 无法直接拿到最终文案。
- **方案**：在浏览器里访问该网站时页面已渲染完成且通过校验，在配套插件中加一个仅自己可见的快捷按钮：
  - 一键读取页面真实的 `document.title`、`meta[name=description]` 与已加载的 favicon；
  - 可直接复制为标准 `NavLink` 代码块，或通过 GitHub API 直接往仓库创建 Commit / PR 完成收录。

### 2. 新增「死链与图标巡检脚本」（`pnpm check-sites`）

- **痛点**：随着收录站点增多，容易出现域名过期、长期 404/5xx、重复收录、或 `public/icons/` 下残留大量未被任何分类引用的孤儿图标。
- **方案**：编写定期可运行的巡检脚本：
  - 并发探测全站外链 HTTP 状态码与重定向目标，输出失效/变更清单；
  - 校验配置中引用的 `icon` 文件是否全部存在于 `public/icons/`；
  - 列出 `public/icons/` 中未被任何配置引用的冗余图片，方便一键清理；
  - 报告跨分类重复 URL，辅助整理。

### 3. 为 `add-site` 增加可选 `--ai` 模式自动精炼中文描述

- **痛点**：很多海外工具站的 `<meta description>` 偏长或属于英文 SEO 堆砌文案，不便于中文独立开发者快速扫读。
- **方案**：在抓取原始英文 `title` / `desc` 后，可选通过轻量 LLM API（如 `--ai` 参数）自动总结成一句 20–50 字的精炼中文介绍，并支持终端确认或微调后再落盘。

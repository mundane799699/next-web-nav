# Next Web Nav - 现代化的前端导航网站

## 前言
在日常学习和工作过程中，我们经常需要收藏和管理大量的网站资源。Next Web Nav 就是为解决这个问题而生的一个现代化导航网站，它不仅提供了优雅的用户界面，还支持完全的自定义配置。

## 特色功能

### 🎯 核心功能
- 📱 完美的响应式设计，支持各种设备
- 🔍 快速的站内实时搜索
- ⚙️ 按分组维护导航数据
- 🔗 支持分享分类链接
- 🌓 优雅的明暗主题切换

### 💡 用户体验
- 🎨 现代化的 UI 设计
- ⚡ 快速的页面加载和响应
- 🔄 流畅的动画过渡效果
- ⌨️ 搜索时用方向键选择站点，按回车打开

### 🛠️ 技术特点
- 基于 Next.js 16 构建
- 使用 Tailwind CSS 实现样式
- 采用 shadcn/ui 组件库
- 从静态配置生成侧边栏、分类卡片和搜索结果
- 支持 TypeScript

## 效果展示
<p align="center">
  <img src="/public/next-web-nav-pc.png" alt="桌面端浅色主题">
  <img src="/public/next-web-nav-pc-dark.png" alt="桌面端深色主题">
</p>

<p align="center">
  <img src="/public/next-web-nav-phone.png" style="width: 45%; margin: 5px;" alt="移动端浅色主题">
  <img src="/public/next-web-nav-phone-dark.png" style="width: 45%; margin: 5px;" alt="移动端深色主题">
</p>

<p align="center"> 基于 <b>Next.js</b> 的现代化前端导航网站 </p>

## 在线预览

🌐 [在线访问地址](https://nav.liwenkai.fun)

## 快速开始

### 1️⃣ 克隆项目
```bash
git clone https://github.com/your-username/next-web-nav.git
cd next-web-nav
```

### 2️⃣ 安装依赖
```bash
# 使用 pnpm（推荐）
pnpm install

# 或使用 npm
npm install

# 或使用 yarn
yarn install
```

### 3️⃣ 启动开发服务器
```bash
# 使用 pnpm
pnpm dev

# 或使用 npm
npm run dev

# 或使用 yarn
yarn dev
```

### 4️⃣ 开始使用
在浏览器中打开 [http://localhost:3000](http://localhost:3000) 即可开始使用

## 自定义导航数据

在 [config/nav](./config/nav) 中找到对应分类，编辑 `items` 数组。每个站点必填 `title` 和 `link`，可选 `desc`、`icon` 和 `tip`。独立分类见 [games.ts](./config/nav/games.ts)，包含二级分类的分组见 [ui-design.ts](./config/nav/ui-design.ts)。

新增一级导航时，在 [config/site.ts](./config/site.ts) 的 `navSections` 中注册，数组顺序决定展示顺序。分类 ID 用于生成 `/#seo` 这样的分享链接。请使用唯一、稳定的 ID，避开 `main` 和 `contact`。

搜索优先匹配完整站名，再匹配站名前缀、标题中的其他位置、分类、网址和描述。用 Node.js 22.18+ 或 24 运行 `pnpm test` 可验证排序规则。

## 部署指南

### Vercel 部署（推荐）
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/liwenka1/next-web-nav)

1. 点击上方按钮
2. 选择或导入你的 GitHub 仓库
3. Vercel 会自动完成部署配置
4. 等待部署完成即可访问

### 其他部署方式
1. 构建生产版本
```bash
pnpm build
```

2. 启动生产服务器
```bash
pnpm start
```

## 贡献指南

### 🤝 如何贡献
1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的改动 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

### 🐛 问题反馈
- 使用 GitHub Issues 提交 bug
- 在提交 bug 时请详细描述问题并附上复现步骤

## 开源协议

本项目采用 MIT 协议开源，完整的协议请参考 [LICENSE](LICENSE) 文件。

## 鸣谢

- 感谢所有贡献者的付出
- 如果觉得项目对你有帮助，欢迎给个 Star ⭐

import type { NavGroupSection } from "@/types/nav"

export const devToolsSection: NavGroupSection = {
  id: "dev-tools",
  title: "开发与设计",
  icon: "Code2",
  children: [
    {
      id: "code-templates",
      title: "代码模板",
      items: [
        {
          title: "MkSaaS",
          icon: "/icons/mksaas.com-favicon-large.ico",
          desc: "MkSaaS 是一个使用最先进的技术栈构建的 AI SaaS 模板，它可以帮助你更快更好地构建你的 AI SaaS 网站。",
          link: "https://mksaas.com"
        },
        {
          title: "ShipAny",
          icon: "/icons/shipany.ai-favicon-large.ico",
          desc: "ShipAny 是一个基于 NextJS 的 AI SaaS 开发框架，内置丰富的功能模块和业务组件，开箱即用，帮助你快速上线网站。",
          link: "https://shipany.ai"
        },
        {
          title: "NEXTY.DEV",
          icon: "/icons/nexty.dev-favicon-large.ico",
          desc: "NEXTY.DEV 是一个功能齐全的 Next.js SaaS 全栈模板，让你能够快速构建各种商业网站，无论是内容站、工具站还是集成 AI 能力的付费网站。",
          link: "https://nexty.dev"
        },
        {
          title: "SaaS-Boilerplate",
          icon: "/icons/saas-boilerplate.png",
          desc: "🚀 SaaS Boilerplate is a powerful and fully customizable template to kickstart your SaaS applications. Built with Next.js and Tailwind CSS, and the modular UI components of Shadcn UI. This Next.js SaaS Template helps you to quickly build and launch SaaS with minimal effort.",
          link: "https://github.com/ixartz/SaaS-Boilerplate"
        },
        {
          title: "Next-js-Boilerplate",
          icon: "/icons/saas-boilerplate.png",
          desc: "🚀 Boilerplate and Starter for Next.js with App Router, Tailwind CSS, and TypeScript ⚡️ Prioritizing developer experience first: Next.js, TypeScript, ESLint, Prettier...",
          link: "https://github.com/ixartz/Next-js-Boilerplate"
        },
        {
          title: "VideoFly",
          icon: "/icons/zifeixu85.png",
          desc: "一个生产级 AI 视频生成 SaaS 模板，基于 Next.js 15 构建，支持 Sora 2、Veo 3.1 等先进 AI 模型。",
          link: "https://github.com/zifeixu85/videofly-template"
        },
        {
          title: "raphael-starterkit-v1",
          icon: "/icons/liuxiaopai.jpeg",
          desc: "这是一个基于 Next.js、Supabase 和 Creem.io 构建的现代化、生产就绪的启动套件。非常适合快速构建具有身份验证、订阅和积分系统的 SaaS 应用程序，让您的 MVP 开发速度提升10倍。",
          link: "https://github.com/Idea-To-Business/raphael-starterkit-v1"
        },
        {
          title: "flux-kontext-template",
          icon: "/icons/liangchenmei.png",
          desc: "FluxKontext.space 是一个基于Next.js 15的现代化AI图像生成平台，集成了Cloudflare Turnstile安全验证、Stripe支付系统、Supabase数据库和多语言支持。",
          link: "https://github.com/CharlieLZ/flux-kontext-template"
        },
        {
          title: "ShipFree",
          icon: "/icons/shipfree.png",
          desc: "ShipFree is a free alternative to ShipFast, designed to simplify and optimize your shipping process. It’s built using modern web technologies like Next.js, Bun, Stripe, Drizzle ORM, Postgres and Tailwindcss.",
          link: "https://github.com/revokslab/ShipFree"
        },
        {
          title: "get-saas",
          icon: "/icons/get-saas.jpeg",
          desc: "Get SaaS 是一个功能完整的 SaaS 模版，集成了用户认证、支付系统、多语言支持、SEO优化等企业级功能。基于 Next.js 和现代化技术栈构建，让您专注于业务逻辑，快速推向全球市场。",
          link: "https://github.com/ItusiAI/get-saas"
        },
        {
          title: "Open-Launch",
          icon: "/icons/open-launch.com-favicon-large.ico",
          desc: "The first complete open source alternative to Product Hunt. Built with modern web technologies.",
          link: "https://github.com/openlaunch-org/Open-Launch"
        },
        {
          title: "vite-web-extension",
          icon: "/icons/JohnBra.jpeg",
          desc: "Minimalist Chrome/Firefox Extension Boilerplate with React + Vite + TypeScript + TailwindCSS",
          link: "https://github.com/JohnBra/vite-web-extension"
        }
      ]
    },
    {
      id: "api-providers",
      title: "API供应商",
      items: [
        {
          title: "Kie.ai",
          icon: "/icons/kie.ai-favicon-large.ico",
          desc: "通过一个API接入最强大的AI模型，支持AI聊天、视频、图像和音乐生成。获取免费API密钥，稳定的表现，以及比Replicate和Fal.ai更优惠的定价。",
          link: "https://kie.ai/zh-CN"
        },
        {
          title: "fal.ai",
          icon: "/icons/fal.ai-favicon-large.ico",
          desc: "Easiest & most cost-effective way to use Gen AI. fal.ai is how devs integrate dozens of generative media models. FLUX, King, Hailuo +600 more",
          link: "https://fal.ai"
        },
        {
          title: "Replicate",
          icon: "/icons/replicate.com-favicon-large.ico",
          desc: "Run open-source machine learning models with a cloud API",
          link: "https://replicate.com"
        },
        {
          title: "WaveSpeedAI",
          icon: "/icons/wavespeed.ai-favicon-large.ico",
          desc: "WaveSpeedAI home – explore the platform that speeds up image, video and audio generation so you can build AI features, creative tools and workflows faster.",
          link: "https://wavespeed.ai"
        },
        {
          title: "evolink.ai",
          icon: "/icons/evolink.ai-favicon-large.ico",
          desc: "Access 40+ AI models for chat, video, image, and music through one EvoLink API, with 99.9% uptime, smart routing, and pricing up to 70% cheaper than direct use.",
          link: "https://evolink.ai"
        },
        {
          title: "rapidapi",
          icon: "/icons/rapidapi.com-favicon-large.ico",
          desc: "Nokia today announced that it has acquired Rapid’s technology assets, including the world’s largest API marketplace, and its highly skilled team.",
          link: "https://rapidapi.com"
        },
        {
          title: "兔子API",
          icon: "/icons/logo-tuzi.png",
          desc: "兔子AI - 专业的AI接口服务平台，支持GPT-4o、Claude-3.7、Grok-3、DeepSeek-V3等300+AI模型。价格仅为官方9.56%起，提供图像生成、联网搜索、文件分析等全功能服务。注册即送0.4美金试用额度，支持API调用、桌面应用、浏览器插件等多种接入方式。",
          link: "https://api.tu-zi.com"
        },
        {
          title: "302.AI",
          icon: "/icons/302.ai-favicon-large.ico",
          desc: "302.AI是按用量付费的企业级AI平台，提供最新图像、视频、音频及语言模型API，一站式接入无需多供应商付费。享企业级稳定性、无TPM限制、丰富开源应用生态，支持私有化部署。立即体验高效AI开发，适用于企业及爱好者",
          link: "https://302.ai"
        },
        {
          title: "apimart",
          icon: "/icons/apimart.ai-favicon-large.ico",
          desc: "The most affordable unified AI API. Integrate GPT-5, Claude 4.5, Sora 2 & Flux.1 with a single key. Developer-friendly, high uptime, and low latency.",
          link: "https://apimart.ai"
        },
        {
          title: "ZenMux",
          icon: "/icons/zenmux.svg",
          desc: "The Enterprise LLM Platform. Get a Unified API for all models, intelligent routing, and AI Model Insurance to eliminate hallucination risk.",
          link: "https://zenmux.ai"
        },
        {
          title: "OpenRouter",
          icon: "/icons/openrouter.ai-favicon-large.ico",
          desc: "The unified interface for LLMs. Find the best models & prices for your prompts",
          link: "https://openrouter.ai"
        }
      ]
    },
    {
      id: "browser-extensions",
      title: "浏览器插件推荐",
      items: [
        {
          title: "AITDK",
          icon: "/icons/aitdk.svg",
          desc: "探索一系列免费的AI SEO工具和AI生成器，旨在提升您的搜索引擎优化策略。利用人工智能技术，提升您网站的可见性和排名。",
          link: "https://aitdk.com"
        },
        {
          title: "SiteData",
          icon: "/icons/sitedata.dev-favicon-large.ico",
          desc: "Instantly analyze website traffic, discover AdSense networks, and uncover SEO opportunities — all privacy-first and completely free. Website Traffic Analytics & SEO Intelligence Platform, Reverse AdSense Lookup, Keyword Research, WHOIS Data",
          link: "https://sitedata.dev"
        },
        {
          title: "TrendsBar",
          icon: "/icons/trendsbar.net-favicon-large.ico",
          desc: "TrendsBar 是一款专门为 Google Trends 提供帮助的浏览器插件，旨在帮助用户批量查看和比较关键词的趋势，提升挖掘关键词的效率。",
          link: "https://trendsbar.net"
        },
        {
          title: "PubSpy.io",
          icon: "/icons/pubspy.io-favicon-large.ico",
          desc: "The fastest AdSense reverse lookup tool - 50% faster, 65% smaller! Instantly find publisher IDs, discover competitor domains, analyze ads.txt files with 99.9% accuracy. Free Chrome extension.",
          link: "https://pubspy.io"
        },
        {
          title: "TrendsRadar",
          icon: "/icons/trendsradar.org-favicon-large.ico",
          desc: "Discover the power of TrendsRadar to enhance your keyword analysis efficiency. Analyze trends in batch, track market movements, and make data-driven decisions with ease.",
          link: "https://trendsradar.org"
        },
        {
          title: "Google Trends Everywhere",
          icon: "/icons/google_trends_everywhere.png",
          desc: "在谷歌搜索结果旁直接对比关键词的搜索趋势，并通过右键菜单快速打开谷歌趋势",
          link: "https://www.crxsoso.com/webstore/detail/lkjapnejglpmnnpljfnnpndjbbopddge"
        }
      ]
    },
    {
      id: "prompts",
      title: "提示词专栏",
      items: [
        {
          title: "GPT Image 2 提示词",
          icon: "/icons/youmind.com-favicon-large.ico",
          desc: "探索 GPT Image 2 的精选提示词——OpenAI 新一代图像模型，具备像素级文字渲染、完美一致性和商用级插画品质。",
          link: "https://youmind.com/zh-CN/gpt-image-2-prompts"
        },
        {
          title: "Nano Banana Pro 免费提示词库",
          icon: "/icons/youmind.com-favicon-large.ico",
          desc: "发现精选的高质量 Nano Banana Pro AI 图像生成提示词集合，直接在 YouMind 中生成精美图像。",
          link: "https://youmind.com/zh-CN/nano-banana-pro-prompts"
        },
        {
          title: "Nano Banana Pro提示词图库 | AI图片提示词案例",
          icon: "/icons/opennana.com-favicon-large.ico",
          desc: "浏览Nano Banana Pro提示词案例图库，筛选和搜索AI图片提示词，快速复制prompt，探索大香蕉提示词灵感。",
          link: "https://opennana.com/awesome-prompt-gallery"
        },
        {
          title: "Prompt Showcase | Remotion",
          icon: "/icons/www.remotion.dev-favicon-large.ico",
          desc: "See what the community has built with Remotion Skills and AI coding agents.",
          link: "https://www.remotion.dev/prompts"
        },
        {
          title: "GPT-Image-2 提示词 — 1000+ 条精选每日更新",
          desc: "1000+ 条精选 GPT-Image-2 提示词，每日更新。覆盖人像摄影、海报插画、UI 样机、信息图、角色设计全场景。免费浏览、复制、收藏。",
          link: "https://image2.fun"
        }
      ]
    }
  ]
}

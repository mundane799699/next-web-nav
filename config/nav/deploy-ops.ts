import type { NavGroupSection } from "@/types/nav"

export const deployOpsSection: NavGroupSection = {
  id: "deploy-ops",
  title: "部署与运营",
  icon: "Rocket",
  children: [
    {
      id: "hosting",
      title: "网站托管",
      items: [
        {
          title: "Vercel",
          icon: "/icons/vercel.com-favicon-large.ico",
          desc: "Vercel gives developers the frameworks, workflows, and infrastructure to build a faster, more personalized web.",
          link: "https://vercel.com"
        },
        {
          title: "Netlify",
          icon: "/icons/www.netlify.com-favicon-large.ico",
          desc: "Build with AI or code, deploy instantly. One platform with everything you need to make real apps live.",
          link: "https://www.netlify.com"
        },
        {
          title: "Railway",
          icon: "/icons/railway.com-favicon-large.ico",
          desc: "Railway is a full-stack cloud for deploying web apps, servers, databases, and more with automatic scaling, monitoring, and security.",
          link: "https://railway.app/"
        }
      ]
    },
    {
      id: "servers",
      title: "服务器推荐",
      items: [
        {
          title: "hetzner",
          icon: "/icons/www.hetzner.com-favicon-large.ico",
          desc: "Hetzner（赫兹纳）是一家总部位于德国的老牌基础架构（IaaS）提供商。在开发者圈子里，它被公认为“性价比之王”。缺点是账号注册严苛。",
          link: "https://www.hetzner.com"
        }
      ]
    },
    {
      id: "domains",
      title: "域名查询",
      items: [
        {
          title: "Query.Domains",
          icon: "/icons/query.domains-favicon-large.ico",
          desc: "免费批量域名可用性检查工具，基于WHOIS查询获得即时结果。支持批量WHOIS查询API。",
          link: "https://query.domains"
        },
        {
          title: "NameBeta",
          icon: "/icons/namebeta.com-favicon-large.ico",
          desc: "即时检查域名是否可注册，并对比各注册商的实时价格。快速找到最优惠的域名注册渠道。",
          link: "https://namebeta.com"
        },
        {
          title: "zh-hans.tld-list.com",
          icon: "/icons/zh-hans.tld-list.com-favicon.ico",
          desc: "比较来自注册商3,495域扩展54的价格。检查域可用性，发现免费功能，并找到最佳域注册商。",
          link: "https://zh-hans.tld-list.com/"
        },
        {
          title: "域名注册折扣码",
          icon: "/icons/zh-hans.tld-list.com-favicon.ico",
          desc: "所有注册商的有效促销代码。在注册商处购买域名时使用这些代码可获得折扣。",
          link: "https://tld-list.com/zh-hans/%E4%BC%98%E6%83%A0%E7%A0%81"
        }
      ]
    },
    {
      id: "payments",
      title: "支付接入",
      items: [
        {
          title: "全球收款手册",
          icon: "/icons/www.setupyourpay.com-favicon-large.ico",
          desc: "远程注册美国公司，开通 Stripe 收款账户，并开始收款。本站一站式解决跨境收款难题的专业指南。涵盖从个人creem收款到美国公司注册到全球收款通道配置的完整流程，开通水星银行，助你轻松实现全球业务拓展。",
          link: "https://www.setupyourpay.com"
        },
        {
          title: "creem",
          icon: "/icons/www.creem.io-favicon-large.ico",
          desc: "Smooth payments for SaaS and Indie Hackers that don't break the bank",
          link: "https://www.creem.io"
        },
        {
          title: "Polar",
          icon: "/icons/polar.sh-favicon-large.ico",
          desc: "Monetize your software with ease",
          link: "https://polar.sh"
        },
        {
          title: "出海研习社",
          icon: "/icons/boat.png",
          desc: "出海研习社（与其国内卷，不如出海浪。）",
          link: "https://minibook.notion.site/b39d0ac975a44f3089639215d96135a0"
        },
        {
          title: "无需信用卡/海外公司，一天内搞定海外 saas 支付问题（包括stripe、俄罗斯支付）",
          icon: "/icons/mowang.png",
          desc: "介绍了302 pay这个支付渠道",
          link: "https://mp.weixin.qq.com/s/f4SBwNP2AIjr37i7UnpALg"
        },
        {
          title: "香港开户，保姆级攻略，四小时速通版！",
          icon: "/icons/liugongzi.webp",
          desc: "转了码的刘公子的b站视频教程，介绍了如何香港开户",
          link: "https://www.bilibili.com/video/BV1LTYAerEge"
        },
        {
          title: "我用一天速通了中银香港、汇丰、众安、蚂蚁",
          icon: "/icons/jonssonyan.png",
          link: "https://mp.weixin.qq.com/s/wJgJFxl__k9djn87iBhfsA"
        },
        {
          title: "从深圳去香港不去网点柜台最快开通汇丰银行账号全流程攻略分享",
          icon: "/icons/gefei.png",
          desc: "可以在手机上看评论区，更详细",
          link: "https://mp.weixin.qq.com/s/V3KFdngsCnSybIWfRnd-lQ"
        },
        {
          title: "一日速通赴港开银行卡攻略",
          icon: "/icons/yujian.png",
          desc: "芋见AI出海的分享",
          link: "https://mp.weixin.qq.com/s/rm1r-lTPYR1u6KvPIAn2yA"
        },
        {
          title: "网站出海每日分享：香港办理银行卡流程",
          icon: "/icons/droidHZ.png",
          desc: "赫兹分享的香港办理银行卡流程",
          link: "https://mp.weixin.qq.com/s/gWbbt30NZJ4RCNK88XuRjA"
        }
      ]
    }
  ]
}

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
      id: "network-env",
      title: "网络环境",
      items: [
        {
          title: "良心云",
          icon: "/icons/xn--9kqz23b19z.com-favicon-large.ico",
          desc: "一个月6块，1000g流量",
          link: "https://xn--9kqz23b19z.com/#/register?code=icPy2ZHF"
        },
        {
          title: "IKUUU VPN",
          icon: "/icons/ikuuu.nl-favicon-large.ico",
          desc: "用下来感觉还不错的机场",
          link: "https://ikuuu.win/auth/register?code=Hydp"
        },
        {
          title: "EqualVPN",
          icon: "/icons/equaldcdn.webp",
          desc: "EqualVPN提供国内直连的高质量住宅IP服务，避免AI降智或网站误封",
          link: "https://www.equaldcdn.com"
        },
        {
          title: "求可用的梯子，现在的梯子挂了",
          icon: "/icons/v2ex.com-favicon-large.ico",
          desc: "看评论回复",
          link: "https://v2ex.com/t/1209006"
        },
        {
          title: "SSR-V2ray-Trojan机场推荐",
          icon: "/icons/github.com-favicon.ico",
          desc: "SSR-V2ray-Trojan机场推荐",
          link: "https://github.com/hwanz/SSR-V2ray-Trojan"
        },
        {
          title: "2026年4月 完整小白自建稳定VPN教程（优化版）",
          icon: "/icons/www.sagasu.art-favicon-large.ico",
          desc: "2026年4月 完整小白自建稳定VPN教程（优化版）",
          link: "https://www.sagasu.art/p/complete-vpn-tutorial-for-beginners-optimal-version"
        },
        {
          title: "VPN Guide",
          icon: "/icons/vpnstools.com-favicon-large.ico",
          desc: "列了三个机场",
          link: "https://vpnstools.com"
        },
        {
          title: "求梯子便宜好用的(   ˊ ᵕ ˋ 💦)俺梯子到期了",
          icon: "/icons/x.com.ico",
          desc: "看底下评论",
          link: "https://x.com/Xxxxx62778/status/2017217946247106780"
        },
        {
          title: "x上分享的一些梯子",
          icon: "/icons/x.com.ico",
          desc: "x上分享的一些梯子",
          link: "/images/vpn.jpg"
        },
        {
          title: "电脑端、安卓端、IOS端使用链式代理住宅IP方案",
          icon: "/icons/bulianglin.com-favicon-large.ico",
          desc: "电脑端、安卓端、IOS端使用链式代理住宅IP方案",
          link: "https://bulianglin.com/archives/relay-1.html"
        },
        {
          title: "如何用住宅IP防止Claude账号被封",
          icon: "/icons/x.com-favicon.ico",
          desc: "介绍了如何用指纹浏览器和住宅IP防止Claude账号被封",
          link: "https://x.com/mkdir700/status/2031761011917848657"
        },
        {
          title: "Clash Verge可视化页面配置链式代理2.0",
          icon: "/icons/notion.so-favicon-large.ico",
          desc: "Clash Verge可视化页面配置链式代理2.0",
          link: "https://www.notion.so/Clash-Verge-2-0-2d8924b9831480d1a05fdb83005cb6ad"
        },
        {
          title: "纯小白无脑教程:如何将梯子绑定住宅静态IP,降低节点风险度",
          icon: "/icons/github.com-favicon.ico",
          desc: "介绍了如何将梯子绑定住宅静态IP",
          link: "https://github.com/QiYongchuan/MyGitBlog/issues/141"
        },
        {
          title: "美区apple id注册教学与购买",
          icon: "/icons/github.com-favicon.ico",
          desc: "美区apple id注册教学与购买",
          link: "https://github.com/kjfx/AppleID"
        },
        {
          title: "Cliproxy",
          icon: "/icons/cliproxy.com-favicon-large.ico",
          desc: "CliProxy是全球最快速的住宅代理，来自180+国家地区的1亿住宅IP",
          link: "https://share.cliproxy.com/share/AI8888"
        },
        {
          title: "Webshare | Fast & Affordable Proxies",
          icon: "/icons/www.webshare.io-favicon-large.ico",
          desc: "Buy anonymous and private proxy servers. 10 proxies for FREE. Download proxy server list. HTTP Proxy SOCKS5 proxy servers. Rotating proxy available. Buy fast proxy.",
          link: "https://www.webshare.io"
        },
        {
          title: "AdsPower指纹浏览器",
          icon: "/icons/www.adspower.net-favicon-large.ico",
          desc: "AdsPower指纹浏览器是一款为跨境电商,广告投放,海外社媒营销等业务提供账号矩阵管理的防关联浏览器,模拟浏览器指纹实现一台电脑多开窗口,Ads指纹浏览器适用于多个平台如跨境电商亚马逊,FB,Google等,是可以实现浏览器多开和高效团队管理协作的超级浏览器。",
          link: "https://www.adspower.net"
        },
        {
          title: "gmaibuy",
          icon: "/icons/gmailbuy.com-favicon-large.ico",
          desc: "谷歌Google账号自助发货平台，购买出售谷歌google邮箱可用于游戏注册、Amazon注册等海外场景，Gmail辅助邮箱格式可直登已添加恢复邮件通常为hotmail、outlook等不区分大小写，Gmail邮箱采用美国姓名注册未添加任何号码，可少量免费谷歌账号进行测试项目，项目合适后再选择批发。",
          link: "https://gmailbuy.com"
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

"use client"

import { ReactNode, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import {
  Bot,
  ChevronDown,
  Code2,
  Compass,
  Copy,
  Gamepad2,
  Globe,
  GraduationCap,
  Lightbulb,
  LucideIcon,
  Mail,
  Megaphone,
  Palette,
  Rocket
} from "lucide-react"

import {
  getSectionIdByCategoryId,
  isNavGroup,
  navCategories,
  NavIconName,
  navSections,
  siteConfig
} from "@/config/site"

interface SidebarProps {
  onLinkClick?: () => void
}

// 分组图标名 → lucide 组件映射（由 NavIconName 编译期强制覆盖所有图标）
const groupIcons: Record<NavIconName, LucideIcon> = {
  Lightbulb,
  Gamepad2,
  Copy,
  Code2,
  Bot,
  Megaphone,
  Palette,
  Rocket,
  Globe,
  GraduationCap,
  Compass
}

// 可复用的高亮行：统一处理激活背景与点击，内容由 children 决定
interface NavItemProps {
  active?: boolean
  onClick: () => void
  children: ReactNode
}

function NavItem({ active, onClick, children }: NavItemProps) {
  return (
    <div className={`cursor-pointer rounded-lg ${active ? "bg-accent" : ""}`} onClick={onClick}>
      {children}
    </div>
  )
}

function navigationFor(activeId: string) {
  return { activeId, openSectionId: getSectionIdByCategoryId(activeId) ?? null }
}

export function Sidebar({ onLinkClick }: SidebarProps) {
  const [{ activeId, openSectionId }, setNavigation] = useState(() => navigationFor(navCategories[0]?.id ?? ""))
  const settleTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("#main [data-nav-category], #contact")
    if (!sections.length) return
    const offset = parseFloat(getComputedStyle(sections[0]).scrollMarginTop)

    const syncActiveSection = () => {
      let current = sections[0].id
      for (const section of sections) {
        if (section.getBoundingClientRect().top > offset + 1) break
        current = section.id
      }
      // 「联系我」在页尾，剩余空间可能不足以让标题滚到顶部。
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) current = "contact"
      setNavigation((prev) => (prev.activeId === current ? prev : navigationFor(current)))
    }

    const onScroll = () => {
      if (settleTimer.current === undefined) {
        syncActiveSection()
        return
      }
      // 点击平滑滚动时跳过途经的分类，停止后再同步，兼容用户中途打断。
      window.clearTimeout(settleTimer.current)
      settleTimer.current = window.setTimeout(() => {
        settleTimer.current = undefined
        syncActiveSection()
      }, 150)
    }

    // 浏览器负责锚点定位，首次渲染后同步已经发生的滚动。
    const frame = window.requestAnimationFrame(syncActiveSection)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("hashchange", syncActiveSection)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("hashchange", syncActiveSection)
      window.clearTimeout(settleTimer.current)
    }
  }, [])

  const toggleSection = (sectionId: string) => {
    setNavigation((prev) => ({ ...prev, openSectionId: prev.openSectionId === sectionId ? null : sectionId }))
  }

  const handleAnchorClick = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    // 保留当前展开的分组，避免收起动画测量高度时打断页面的平滑滚动。
    setNavigation((prev) => ({ ...prev, activeId: id }))
    window.history.replaceState(window.history.state, "", `#${id}`)
    // 已在目标位置时不会触发 scroll，也要解除锁定。
    window.clearTimeout(settleTimer.current)
    settleTimer.current = window.setTimeout(() => {
      settleTimer.current = undefined
    }, 150)
    target.scrollIntoView({ behavior: "smooth" })
    onLinkClick?.()
  }

  return (
    <nav className="flex h-screen w-full flex-col flex-nowrap bg-background px-4 pt-16 font-semibold sm:w-60 sm:bg-background sm:px-6 sm:pb-6 sm:pt-0">
      <div className="mx-6 hidden sm:flex sm:h-14 sm:items-center sm:gap-2">
        <Image
          src={siteConfig.logo}
          alt="Logo"
          width={28}
          height={28}
          className="overflow-hidden border border-slate-600 object-fill"
        />
        <h2 className="text-lg font-semibold tracking-tight">{siteConfig.name}</h2>
      </div>
      <div className="flex-start relative z-40 flex min-h-0 w-full flex-1 flex-col overflow-y-auto overflow-x-hidden rounded pt-4 opacity-100">
        <div className="space-y-1 pb-12 pt-2">
          {navSections.map((section) => {
            const Icon = groupIcons[section.icon]
            const isGroup = isNavGroup(section)
            const open = openSectionId === section.id
            return (
              <div key={section.id}>
                {/* 顶级导航项：独立分类直接跳转，二级分组展开/收起（手风琴） */}
                <NavItem
                  active={!isGroup && activeId === section.id}
                  onClick={() => (isGroup ? toggleSection(section.id) : handleAnchorClick(section.id))}
                >
                  <div className="flex items-center gap-3 p-2 text-sm">
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="flex-1 truncate">{section.title}</span>
                    {isGroup && (
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${open ? "" : "-rotate-90"}`}
                      />
                    )}
                  </div>
                </NavItem>
                {/* 二级分类列表 */}
                <AnimatePresence initial={false}>
                  {isGroup && open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      {section.children.map((child) => (
                        <NavItem
                          key={child.id}
                          active={activeId === child.id}
                          onClick={() => handleAnchorClick(child.id)}
                        >
                          <div className="flex items-center p-2 pl-10 text-sm">
                            <span className="truncate">{child.title}</span>
                          </div>
                        </NavItem>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
          {/* 联系我 */}
          <NavItem active={activeId === "contact"} onClick={() => handleAnchorClick("contact")}>
            <div className="flex items-center gap-3 p-2 text-sm">
              <Mail className="h-5 w-5 shrink-0" />
              <span className="flex-1 truncate">联系我</span>
            </div>
          </NavItem>
        </div>
      </div>
    </nav>
  )
}

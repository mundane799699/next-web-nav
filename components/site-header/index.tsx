"use client"

import Link from "next/link"
import { useState } from "react"
import { DialogTitle } from "@radix-ui/react-dialog"
import { Menu, Puzzle } from "lucide-react"

import { siteConfig } from "@/config/site"
import { Button } from "@/components/ui/button"
import { CommandDialog, CommandInput } from "@/components/ui/command"

import { Icons } from "./components/icons"
import { SearchResults } from "./components/search-results"
import { ThemeToggle } from "./components/theme-toggle"

interface SiteHeaderProps {
  onMenuClick: () => void
}

export function SiteHeader({ onMenuClick }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full bg-background dark:border-slate-50/[0.06] lg:border-b lg:border-slate-900/10">
      <div className="container m-0 flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        {/* 汉堡菜单按钮，只在 sm 以下屏幕显示 */}
        <div className="flex items-center sm:hidden">
          <Button variant="ghost" size="icon" onClick={onMenuClick} className="rounded-full">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </div>
        <nav className="flex flex-1 items-center justify-end space-x-4">
          <div className="flex w-full items-center space-x-1 sm:w-auto">
            <Button
              variant="outline"
              className="relative h-8 w-full justify-start rounded-[0.5rem] bg-muted/50 text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-56 xl:w-64"
              onClick={() => setOpen(true)}
            >
              搜索网站...
            </Button>
            <Link href={siteConfig.links.chromeExtension} target="_blank" rel="noreferrer">
              <Button className="rounded-full" variant="ghost" size="sm">
                <Puzzle className="mr-1 h-4 w-4" />
                <span className="hidden sm:inline">配套浏览器插件</span>
              </Button>
            </Link>
            <Link href={siteConfig.links.twitter} target="_blank" rel="noreferrer">
              <Button className="rounded-full" variant="ghost" size="icon">
                <Icons.twitter className="h-5 w-5 fill-current" />
                <span className="sr-only">Twitter</span>
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </nav>
      </div>
      <CommandDialog open={open} onOpenChange={setOpen} shouldFilter={false}>
        <DialogTitle className="hidden" />
        <CommandInput placeholder="Type a command or search..." />
        <SearchResults onClose={() => setOpen(false)} />
      </CommandDialog>
    </header>
  )
}

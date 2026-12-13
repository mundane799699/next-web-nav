import { useCommandState } from "cmdk"
import { Circle, Laptop, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { navCategories, type FlatNavCategory, type NavLink } from "@/config/site"
import { searchNav } from "@/lib/nav-search"
import { buildOutboundHref } from "@/lib/outbound-link"
import { CommandEmpty, CommandGroup, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command"

const themes = [
  { label: "Light", icon: Sun },
  { label: "Dark", icon: Moon },
  { label: "System", icon: Laptop }
]

export function SearchResults({ onClose }: { onClose: () => void }) {
  const query = useCommandState((state) => state.search.trim().toLowerCase())
  const { setTheme } = useTheme()
  const matchingThemes = themes.filter(({ label }) => label.toLowerCase().includes(query))
  const exactTheme = matchingThemes.some(({ label }) => label.toLowerCase() === query)

  const themeGroup = matchingThemes.length > 0 && (
    <CommandGroup heading="Theme">
      {matchingThemes.map(({ label, icon: Icon }) => (
        <CommandItem
          key={label}
          onSelect={() => {
            onClose()
            setTheme(label.toLowerCase())
          }}
        >
          <Icon />
          {label}
        </CommandItem>
      ))}
    </CommandGroup>
  )

  function renderLink(category: FlatNavCategory, item: NavLink) {
    const id = `${category.id}:${item.link}`
    return (
      <CommandItem
        key={id}
        value={id}
        onSelect={() => {
          onClose()
          window.open(buildOutboundHref(item), "_blank", "noopener")
        }}
      >
        <Circle className="mr-2 h-3 w-3 shrink-0" />
        <span className="min-w-0 break-words">{item.title}</span>
        {query && <span className="ml-auto shrink-0 text-xs text-muted-foreground">{category.title}</span>}
      </CommandItem>
    )
  }

  return (
    <CommandList>
      <CommandEmpty>No results found.</CommandEmpty>
      {exactTheme && themeGroup}
      {query
        ? searchNav(navCategories, query).map(({ category, item }) => renderLink(category, item))
        : navCategories.map((category) => {
            const heading =
              category.sectionTitle === category.title ? category.title : `${category.sectionTitle} / ${category.title}`
            return (
              <CommandGroup heading={heading} key={category.id}>
                {category.items.map((item) => renderLink(category, item))}
              </CommandGroup>
            )
          })}
      <CommandSeparator />
      {!exactTheme && themeGroup}
    </CommandList>
  )
}

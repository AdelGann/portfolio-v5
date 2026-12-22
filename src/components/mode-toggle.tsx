import { flushSync } from "react-dom"
import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTheme } from "@/components/theme-provider"

type ThemeOption = "light" | "dark" | "system"

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => unknown
}

export function ModeToggle() {
  const { setTheme } = useTheme()

  const changeTheme = (next: ThemeOption) => {
    const root = document.documentElement
    const systemIsDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches
    const targetIsDark = next === "dark" || (next === "system" && systemIsDark)
    root.style.setProperty(
      "--theme-reveal",
      targetIsDark ? "theme-reveal-down" : "theme-reveal-up",
    )

    const run = () => {
      const doc = document as DocumentWithViewTransition

      if (typeof doc.startViewTransition === "function") {
        doc.startViewTransition(() => {
          flushSync(() => setTheme(next))
        })
        return
      }

      root.classList.add("theme-transitioning")
      setTheme(next)
      window.setTimeout(() => root.classList.remove("theme-transitioning"), 450)
    }

    window.requestAnimationFrame(() => window.requestAnimationFrame(run))
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => changeTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => changeTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => changeTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

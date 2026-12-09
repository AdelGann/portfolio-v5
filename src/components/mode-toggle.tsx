import { flushSync } from "react-dom"
import type { MouseEvent as ReactMouseEvent } from "react"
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

  const changeTheme = (next: ThemeOption, event?: ReactMouseEvent) => {
    const root = document.documentElement
    root.style.setProperty("--theme-x", event ? `${event.clientX}px` : "50%")
    root.style.setProperty("--theme-y", event ? `${event.clientY}px` : "50%")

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
        <DropdownMenuItem onClick={(event) => changeTheme("light", event)}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={(event) => changeTheme("dark", event)}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={(event) => changeTheme("system", event)}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

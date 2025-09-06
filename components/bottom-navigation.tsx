"use client"

import { Home, Calendar, TrendingUp, Compass } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface BottomNavigationProps {
  hasHubs: boolean
}

export function BottomNavigation({ hasHubs }: BottomNavigationProps) {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border/50 z-40">
      <div className="flex items-center justify-around py-3 px-4 max-w-md mx-auto">
        <Link
          href="/"
          className={`flex flex-col items-center gap-1 py-2 transition-colors ${
            isActive("/") ? "text-primary" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-xs font-medium">Home</span>
        </Link>

        {hasHubs && (
          <>
            <Link
              href="/calendar"
              className={`flex flex-col items-center gap-1 py-2 transition-colors ${
                isActive("/calendar") ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Calendar className="w-5 h-5" />
              <span className="text-xs">Calendar</span>
            </Link>

            <Link
              href="/progress"
              className={`flex flex-col items-center gap-1 py-2 transition-colors ${
                isActive("/progress") ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span className="text-xs">Progress</span>
            </Link>
          </>
        )}

        <Link
          href="/discovery"
          className={`flex flex-col items-center gap-1 py-2 transition-colors ${
            isActive("/discovery") ? "text-primary" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-xs">Discovery</span>
        </Link>
      </div>
    </div>
  )
}

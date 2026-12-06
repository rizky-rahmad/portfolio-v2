"use client"

import Link from "next/link"
import { ArrowLeft, ArrowUp, FlaskConical } from "lucide-react"
import { cn } from "@/lib/utils"
import { Navbar } from "@/components/portfolio/navbar"
import { useLanguage } from "@/components/language-provider"

export type DemoTab = { id: string; label: string }

export function DemoShell({
  title,
  description,
  tabs,
  active,
  onTab,
  children,
}: {
  title: string
  description: string
  tabs?: DemoTab[]
  active?: string
  onTab?: (id: string) => void
  children: React.ReactNode
}) {
  const { t } = useLanguage()
  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-18 pb-6 sm:pt-24 sm:pb-10">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/demos"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.demos.allDemos}</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-card border border-border text-muted-foreground whitespace-nowrap">
            <FlaskConical className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
            <span>{t.demos.localMock}</span>
          </span>
        </div>

        <h1 className="mt-1 text-xl sm:text-3xl font-bold text-foreground text-balance">
          {title}
        </h1>
        <p className="mt-1 text-muted-foreground text-sm sm:text-base max-w-2xl text-pretty">
          {description}
        </p>

        {tabs && onTab && (
          <div
            className="mt-3 sm:mt-5 -mx-4 px-4 sm:mx-0 sm:px-0 flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label={t.demos.sectionsAria(title)}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active === tab.id}
                onClick={() => onTab(tab.id)}
                className={cn(
                  "shrink-0 whitespace-nowrap px-3.5 py-2 text-sm font-medium rounded-xl border transition-colors min-h-10 sm:min-h-11 cursor-pointer active:scale-[0.98]",
                  active === tab.id
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/30"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-3 sm:mt-4">{children}</div>
      </div>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 pr-18 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-3 text-xs text-muted-foreground">
          <span className="truncate">© {new Date().getFullYear()} Rahmad Rizki</span>
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/" className="py-1.5 hover:text-primary transition-colors">
              {t.demos.footerPortfolio}
            </Link>
            <Link href="/demos" className="py-1.5 hover:text-primary transition-colors">
              {t.demos.footerDemos}
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1 py-1.5 hover:text-primary transition-colors"
              aria-label={t.demos.backToTopAria}
            >
              <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.demos.footerTop}</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  )
}
